import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";
import * as jose from "jose";
import { middleware } from "../src/middleware";
import { getClientIpFromHeaders, ipInCidr, isIpAllowed } from "../src/lib/client-ip";
import { checkRateLimit, RateLimitError } from "../src/lib/rate-limit";
import { ensureMigrated, query, resetDbForTests } from "../src/lib/db";
import nextConfig from "../next.config.mjs";

const savedEnv = { ...process.env };

afterEach(() => {
  process.env = { ...savedEnv };
});

async function forgedToken(claims: Record<string, unknown>): Promise<string> {
  return new jose.SignJWT(claims)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode("attacker-controlled-secret-value-123456"));
}

describe("client IP extraction and CIDR matching", () => {
  it("prefers the platform header over spoofable x-forwarded-for in production", () => {
    (process.env as Record<string, string>).NODE_ENV = "production";
    const headers = new Headers({
      "x-forwarded-for": "203.0.113.9",
      "x-vercel-forwarded-for": "198.51.100.7",
    });
    expect(getClientIpFromHeaders(headers)).toBe("198.51.100.7");
  });

  it("ignores plain x-forwarded-for in production", () => {
    (process.env as Record<string, string>).NODE_ENV = "production";
    const headers = new Headers({ "x-forwarded-for": "203.0.113.9" });
    expect(getClientIpFromHeaders(headers)).toBe("unknown");
  });

  it("matches arbitrary IPv4 and IPv6 CIDR prefixes", () => {
    expect(ipInCidr("203.0.113.100", "203.0.113.64/26")).toBe(true);
    expect(ipInCidr("203.0.113.10", "203.0.113.64/26")).toBe(false);
    expect(ipInCidr("10.20.30.40", "10.0.0.0/8")).toBe(true);
    expect(ipInCidr("2001:db8:abcd::1", "2001:db8::/32")).toBe(true);
    expect(ipInCidr("2001:db9::1", "2001:db8::/32")).toBe(false);
    expect(ipInCidr("203.0.113.9", "not-a-cidr")).toBe(false);
  });

  it("does not allow localhost unless explicitly enabled for development", () => {
    expect(isIpAllowed("127.0.0.1", "203.0.113.0/24")).toBe(false);
    expect(isIpAllowed("::1", "203.0.113.0/24")).toBe(false);
    expect(
      isIpAllowed("127.0.0.1", "203.0.113.0/24", { allowLocalhost: true })
    ).toBe(true);
    expect(isIpAllowed("unknown", "203.0.113.0/24")).toBe(false);
  });
});

describe("middleware fails closed without JWT_SECRET", () => {
  it("rejects a forged admin token on /console", async () => {
    delete process.env.JWT_SECRET;
    delete process.env.ADMIN_ALLOWED_IPS;
    delete process.env.ADMIN_HOST;
    const token = await forgedToken({ aud: "juris-admin", role: "admin" });
    const req = new NextRequest("http://localhost:3000/console", {
      headers: { Cookie: `juris_admin_session=${token}` },
    });
    const res = await middleware(req);
    expect(res.status).toBe(404);
  });

  it("redirects a forged user token on /dashboard to login", async () => {
    delete process.env.JWT_SECRET;
    const token = await forgedToken({ sub: "attacker" });
    const req = new NextRequest("http://localhost:3000/dashboard", {
      headers: { Cookie: `juris_session=${token}` },
    });
    const res = await middleware(req);
    expect(res.status).toBeGreaterThanOrEqual(300);
    expect(res.headers.get("location")).toContain("/login");
  });

  it("blocks spoofed x-forwarded-for against the console IP allowlist in production", async () => {
    (process.env as Record<string, string>).NODE_ENV = "production";
    process.env.ADMIN_ALLOWED_IPS = "203.0.113.0/24";
    delete process.env.ADMIN_HOST;
    const req = new NextRequest("http://localhost:3000/console/login", {
      headers: { "x-forwarded-for": "203.0.113.55" },
    });
    const res = await middleware(req);
    expect(res.status).toBe(404);
  });
});

describe("atomic rate limiter", () => {
  beforeEach(async () => {
    resetDbForTests();
    await ensureMigrated();
    await query("DELETE FROM rate_limits WHERE key LIKE 'test_atomic:%'");
  });

  it("allows exactly the limit under concurrency", async () => {
    const attempts = Array.from({ length: 12 }, () =>
      checkRateLimit({ key: "test_atomic:burst", limit: 5, windowSeconds: 60 })
    );
    const results = await Promise.allSettled(attempts);
    const allowed = results.filter((r) => r.status === "fulfilled").length;
    const blocked = results.filter(
      (r) => r.status === "rejected" && r.reason instanceof RateLimitError
    ).length;
    expect(allowed).toBe(5);
    expect(blocked).toBe(7);
  });

  it("resets after the window expires", async () => {
    await checkRateLimit({ key: "test_atomic:window", limit: 1, windowSeconds: 60 });
    await expect(
      checkRateLimit({ key: "test_atomic:window", limit: 1, windowSeconds: 60 })
    ).rejects.toBeInstanceOf(RateLimitError);
    await query(
      "UPDATE rate_limits SET window_start = NOW() - INTERVAL '2 minutes' WHERE key = $1",
      ["test_atomic:window"]
    );
    await expect(
      checkRateLimit({ key: "test_atomic:window", limit: 1, windowSeconds: 60 })
    ).resolves.toBeUndefined();
  });
});

describe("copilot redirect", () => {
  it("permanently redirects /copilot to /chat", async () => {
    const redirects = await nextConfig.redirects!();
    expect(redirects).toContainEqual({
      source: "/copilot",
      destination: "/chat",
      permanent: true,
    });
  });
});
