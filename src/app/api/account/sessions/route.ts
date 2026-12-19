import { NextRequest, NextResponse } from "next/server";
import {
  buildClearSessionCookieHeader,
  getClientIp,
  requireUser,
  revokeUserSession,
  verifyCsrfOrigin,
} from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import { ensureMigrated, query } from "@/lib/db";
import { handleRouteError, jsonError } from "@/lib/http-error";

export const runtime = "nodejs";

function summarizeUserAgent(ua: string | null): string {
  if (!ua) return "Unknown browser";
  const lower = ua.toLowerCase();
  let browser = "Browser";
  if (lower.includes("edg/")) browser = "Edge";
  else if (lower.includes("chrome/") && !lower.includes("edg/")) browser = "Chrome";
  else if (lower.includes("firefox/")) browser = "Firefox";
  else if (lower.includes("safari/") && !lower.includes("chrome/")) browser = "Safari";

  let os = "Device";
  if (lower.includes("windows")) os = "Windows";
  else if (lower.includes("mac os")) os = "macOS";
  else if (lower.includes("iphone") || lower.includes("ipad")) os = "iOS";
  else if (lower.includes("android")) os = "Android";
  else if (lower.includes("linux")) os = "Linux";

  return `${browser} on ${os}`;
}

export async function GET(req: NextRequest) {
  try {
    await ensureMigrated();
    const user = await requireUser(req);
    const res = await query<{
      id: string;
      ip: string | null;
      user_agent: string | null;
      created_at: string;
      last_seen_at: string;
      expires_at: string;
    }>(
      `SELECT id, ip, user_agent, created_at, last_seen_at, expires_at
       FROM user_sessions
       WHERE user_id = $1 AND revoked_at IS NULL AND expires_at > NOW()
       ORDER BY last_seen_at DESC
       LIMIT 25`,
      [user.id]
    );

    return NextResponse.json({
      sessions: res.rows.map((s) => ({
        id: s.id,
        ip: s.ip || "Unknown",
        device: summarizeUserAgent(s.user_agent),
        createdAt: s.created_at,
        lastSeenAt: s.last_seen_at,
        expiresAt: s.expires_at,
        isCurrent: s.id === user.currentSessionId,
      })),
    });
  } catch (err) {
    return handleRouteError(err);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    verifyCsrfOrigin(req);
    await ensureMigrated();
    const user = await requireUser(req);
    const sessionId = req.nextUrl.searchParams.get("id");
    if (!sessionId || !/^[0-9a-f-]{36}$/i.test(sessionId)) {
      return jsonError(400, "invalid_session_id", "Valid session ID is required.");
    }

    const revoked = await revokeUserSession(sessionId, user.id);
    if (!revoked) {
      return jsonError(404, "not_found", "Active session not found.");
    }

    await logAudit({
      userId: user.id,
      action: "session_revoked",
      target: sessionId,
      ip: getClientIp(req),
      userAgent: req.headers.get("user-agent"),
    });

    const isCurrent = sessionId === user.currentSessionId;
    return NextResponse.json(
      { ok: true, revokedCurrent: isCurrent },
      {
        status: 200,
        headers: isCurrent ? { "Set-Cookie": buildClearSessionCookieHeader() } : undefined,
      }
    );
  } catch (err) {
    return handleRouteError(err);
  }
}
