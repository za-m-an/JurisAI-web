import { NextRequest, NextResponse } from "next/server";
import {
  buildSessionCookieHeader,
  createUserSession,
  getClientIp,
  signSessionToken,
  UserRole,
  verifyCsrfOrigin,
  verifyPassword,
} from "@/lib/auth";
import { verifyAndBurnRecoveryCode, verifyTotpToken } from "@/lib/admin-auth";
import { decryptSecret } from "@/lib/crypto";
import { logAudit } from "@/lib/audit";
import { ensureMigrated, query } from "@/lib/db";
import { handleRouteError, jsonError } from "@/lib/http-error";
import { checkRateLimit } from "@/lib/rate-limit";
import { LoginSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    verifyCsrfOrigin(req);
    await ensureMigrated();
    const ip = getClientIp(req);
    const rawBody = await req.json();
    const parsed = LoginSchema.parse(rawBody);

    // Rate limit: 20 attempts / 15 min per IP and 5 attempts / 15 min per (email+IP)
    await checkRateLimit({
      key: `login:ip:${ip}`,
      limit: 20,
      windowSeconds: 900,
      ip,
    });
    await checkRateLimit({
      key: `login:email_ip:${parsed.email}:${ip}`,
      limit: 5,
      windowSeconds: 900,
      ip,
    });

    const res = await query<{
      id: string;
      email: string;
      password_hash: string;
      full_name: string;
      role: UserRole;
      organisation: string | null;
      is_active: boolean;
      token_version: number;
      totp_secret_enc: string | null;
      totp_enabled: boolean;
      totp_recovery_hashes: string[];
    }>(
      `SELECT id, email, password_hash, full_name, role, organisation, is_active, token_version,
              totp_secret_enc, totp_enabled, totp_recovery_hashes
       FROM users WHERE email = $1 LIMIT 1`,
      [parsed.email]
    );

    const user = res.rows[0];
    if (!user || !user.is_active || user.role === "admin") {
      await logAudit({
        userId: user?.id ?? null,
        action: "login_failed",
        target: parsed.email,
        ip,
        userAgent: req.headers.get("user-agent"),
      });
      return jsonError(401, "invalid_credentials", "Invalid email or password.");
    }

    const ok = await verifyPassword(parsed.password, user.password_hash);
    if (!ok) {
      await logAudit({
        userId: user.id,
        action: "login_failed",
        target: parsed.email,
        ip,
        userAgent: req.headers.get("user-agent"),
      });
      return jsonError(401, "invalid_credentials", "Invalid email or password.");
    }

    if (user.totp_enabled && user.totp_secret_enc) {
      if (parsed.recoveryCode) {
        const burnResult = await verifyAndBurnRecoveryCode(
          parsed.recoveryCode,
          user.totp_recovery_hashes || []
        );
        if (!burnResult.valid) {
          await logAudit({
            userId: user.id,
            action: "login_failed",
            target: parsed.email,
            ip,
            userAgent: req.headers.get("user-agent"),
            meta: { reason: "invalid_recovery_code" },
          });
          return jsonError(401, "invalid_recovery_code", "Invalid recovery code.");
        }
        await query("UPDATE users SET totp_recovery_hashes = $1 WHERE id = $2", [
          burnResult.remainingHashes,
          user.id,
        ]);
      } else if (parsed.totpCode) {
        const rawSecret = decryptSecret(user.totp_secret_enc);
        if (!verifyTotpToken(rawSecret, parsed.totpCode)) {
          await logAudit({
            userId: user.id,
            action: "login_failed",
            target: parsed.email,
            ip,
            userAgent: req.headers.get("user-agent"),
            meta: { reason: "invalid_totp" },
          });
          return jsonError(401, "invalid_totp", "Invalid two-factor authentication code.");
        }
      } else {
        return NextResponse.json(
          {
            error: "totp_required",
            totpRequired: true,
            message: "Enter your 6-digit authenticator code or a recovery code to complete sign-in.",
          },
          { status: 401 }
        );
      }
    }

    await query("UPDATE users SET last_login_at = NOW() WHERE id = $1", [user.id]);

    const sid = await createUserSession({
      userId: user.id,
      ip,
      userAgent: req.headers.get("user-agent"),
    });

    const token = await signSessionToken({
      sub: user.id,
      role: user.role,
      tv: Number(user.token_version),
      sid,
    });

    await logAudit({
      userId: user.id,
      action: "login_success",
      target: user.email,
      ip,
      userAgent: req.headers.get("user-agent"),
    });

    return NextResponse.json(
      {
        user: {
          id: user.id,
          email: user.email,
          fullName: user.full_name,
          role: user.role,
          organisation: user.organisation,
        },
      },
      {
        status: 200,
        headers: {
          "Set-Cookie": buildSessionCookieHeader(token),
        },
      }
    );
  } catch (err) {
    return handleRouteError(err);
  }
}
