import { NextRequest, NextResponse } from "next/server";
import {
  buildTotpUri,
  generateRecoveryCodes,
  generateTotpQrCodeDataUrl,
  generateTotpSecret,
  hashRecoveryCodes,
  verifyAndBurnRecoveryCode,
  verifyTotpToken,
} from "@/lib/admin-auth";
import { logAudit } from "@/lib/audit";
import { getClientIp, requireUser, verifyCsrfOrigin, verifyPassword } from "@/lib/auth";
import { decryptSecret, encryptSecret } from "@/lib/crypto";
import { ensureMigrated, query } from "@/lib/db";
import { handleRouteError, jsonError } from "@/lib/http-error";
import { z } from "zod";

export const runtime = "nodejs";

const VerifyTotpSchema = z.object({
  code: z.string().trim().min(6).max(12),
});

const DisableTotpSchema = z.object({
  password: z.string().min(1),
  code: z.string().trim().optional(),
});

export async function GET(req: NextRequest) {
  try {
    await ensureMigrated();
    const user = await requireUser(req);
    const res = await query<{ totp_enabled: boolean; totp_recovery_hashes: string[] | null }>(
      "SELECT totp_enabled, totp_recovery_hashes FROM users WHERE id = $1 LIMIT 1",
      [user.id]
    );
    const row = res.rows[0];
    return NextResponse.json({
      totpEnabled: Boolean(row?.totp_enabled),
      recoveryCodesRemaining: Array.isArray(row?.totp_recovery_hashes)
        ? row.totp_recovery_hashes.length
        : 0,
    });
  } catch (err) {
    return handleRouteError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    verifyCsrfOrigin(req);
    await ensureMigrated();
    const user = await requireUser(req);

    const check = await query<{ totp_enabled: boolean }>(
      "SELECT totp_enabled FROM users WHERE id = $1 LIMIT 1",
      [user.id]
    );
    if (check.rows[0]?.totp_enabled) {
      return jsonError(400, "already_enabled", "Two-factor authentication is already enabled.");
    }

    const secret = generateTotpSecret();
    const uri = buildTotpUri(user.email, secret);
    const qrCodeDataUrl = await generateTotpQrCodeDataUrl(uri);
    const encrypted = encryptSecret(secret);

    await query("UPDATE users SET totp_secret_enc = $1, totp_enabled = FALSE WHERE id = $2", [
      encrypted,
      user.id,
    ]);

    return NextResponse.json({
      secret,
      qrCodeDataUrl,
    });
  } catch (err) {
    return handleRouteError(err);
  }
}

export async function PUT(req: NextRequest) {
  try {
    verifyCsrfOrigin(req);
    await ensureMigrated();
    const user = await requireUser(req);
    const body = await req.json();
    const parsed = VerifyTotpSchema.parse(body);

    const res = await query<{ totp_secret_enc: string | null; totp_enabled: boolean }>(
      "SELECT totp_secret_enc, totp_enabled FROM users WHERE id = $1 LIMIT 1",
      [user.id]
    );
    const row = res.rows[0];
    if (!row?.totp_secret_enc) {
      return jsonError(400, "setup_required", "Start two-factor setup before verifying a code.");
    }

    const secret = decryptSecret(row.totp_secret_enc);
    if (!verifyTotpToken(secret, parsed.code)) {
      return jsonError(400, "invalid_totp", "Invalid 6-digit authenticator code.");
    }

    const recoveryCodes = generateRecoveryCodes(8);
    const recoveryHashes = await hashRecoveryCodes(recoveryCodes);

    await query(
      "UPDATE users SET totp_enabled = TRUE, totp_recovery_hashes = $1 WHERE id = $2",
      [recoveryHashes, user.id]
    );

    await logAudit({
      userId: user.id,
      action: "totp_enabled",
      target: user.email,
      ip: getClientIp(req),
      userAgent: req.headers.get("user-agent"),
    });

    return NextResponse.json({
      enabled: true,
      recoveryCodes,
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
    const body = await req.json();
    const parsed = DisableTotpSchema.parse(body);

    const res = await query<{
      password_hash: string;
      totp_enabled: boolean;
      totp_secret_enc: string | null;
      totp_recovery_hashes: string[] | null;
    }>(
      "SELECT password_hash, totp_enabled, totp_secret_enc, totp_recovery_hashes FROM users WHERE id = $1 LIMIT 1",
      [user.id]
    );
    const row = res.rows[0];
    if (!row) {
      return jsonError(404, "not_found", "Account not found.");
    }

    const pwOk = await verifyPassword(parsed.password, row.password_hash);
    if (!pwOk) {
      return jsonError(401, "invalid_password", "Password confirmation failed.");
    }

    if (row.totp_enabled && row.totp_secret_enc && parsed.code) {
      const secret = decryptSecret(row.totp_secret_enc);
      const validTotp = verifyTotpToken(secret, parsed.code);
      if (!validTotp) {
        const burn = await verifyAndBurnRecoveryCode(parsed.code, row.totp_recovery_hashes || []);
        if (!burn.valid) {
          return jsonError(401, "invalid_totp", "Invalid authenticator or recovery code.");
        }
      }
    }

    await query(
      "UPDATE users SET totp_enabled = FALSE, totp_secret_enc = NULL, totp_recovery_hashes = ARRAY[]::TEXT[] WHERE id = $1",
      [user.id]
    );

    await logAudit({
      userId: user.id,
      action: "totp_disabled",
      target: user.email,
      ip: getClientIp(req),
      userAgent: req.headers.get("user-agent"),
    });

    return NextResponse.json({ enabled: false });
  } catch (err) {
    return handleRouteError(err);
  }
}
