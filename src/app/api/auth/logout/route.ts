import { NextRequest, NextResponse } from "next/server";
import {
  buildClearSessionCookieHeader,
  extractTokenFromRequest,
  getClientIp,
  revokeUserSession,
  verifyCsrfOrigin,
  verifySessionToken,
} from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import { ensureMigrated, query } from "@/lib/db";
import { handleRouteError } from "@/lib/http-error";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    verifyCsrfOrigin(req);
    await ensureMigrated();
    let userId: string | null = null;
    try {
      const token = extractTokenFromRequest(req);
      if (token) {
        const payload = await verifySessionToken(token);
        userId = payload.sub;
        if (payload.sid) {
          await revokeUserSession(payload.sid, payload.sub);
        } else {
          await query("UPDATE users SET token_version = token_version + 1 WHERE id = $1", [
            payload.sub,
          ]);
        }
      }
    } catch {
      // Allow logout even if session is already expired
    }

    await logAudit({
      userId,
      action: "logout",
      ip: getClientIp(req),
      userAgent: req.headers.get("user-agent"),
    });

    return NextResponse.json(
      { ok: true },
      {
        status: 200,
        headers: {
          "Set-Cookie": buildClearSessionCookieHeader(),
        },
      }
    );
  } catch (err) {
    return handleRouteError(err);
  }
}
