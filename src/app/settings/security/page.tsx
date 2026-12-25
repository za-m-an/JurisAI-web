"use client";

import React, { useCallback, useEffect, useState } from "react";
import LoadingScreen from "@/components/loading-screen";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface ActiveSession {
  id: string;
  ip: string;
  device: string;
  createdAt: string;
  lastSeenAt: string;
  isCurrent: boolean;
}

export default function SecuritySettingsPage() {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [deletePassword, setDeletePassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Two-factor state
  const [totpEnabled, setTotpEnabled] = useState(false);
  const [recoveryRemaining, setRecoveryRemaining] = useState(0);
  const [setupSecret, setSetupSecret] = useState<string | null>(null);
  const [setupQr, setSetupQr] = useState<string | null>(null);
  const [verifyCode, setVerifyCode] = useState("");
  const [recoveryCodes, setRecoveryCodes] = useState<string[] | null>(null);
  const [disablePassword, setDisablePassword] = useState("");
  const [disableCode, setDisableCode] = useState("");
  const [showDisableForm, setShowDisableForm] = useState(false);
  const [totpBusy, setTotpBusy] = useState(false);

  // Active sessions state
  const [sessions, setSessions] = useState<ActiveSession[]>([]);
  const [revokingId, setRevokingId] = useState<string | null>(null);

  const loadSecurityData = useCallback(async () => {
    try {
      const meRes = await fetch("/api/auth/me");
      if (!meRes.ok) {
        router.replace("/login");
        return;
      }
      const [totpRes, sessRes] = await Promise.all([
        fetch("/api/account/totp"),
        fetch("/api/account/sessions"),
      ]);
      if (totpRes.ok) {
        const tData = await totpRes.json();
        setTotpEnabled(Boolean(tData.totpEnabled));
        setRecoveryRemaining(Number(tData.recoveryCodesRemaining || 0));
      }
      if (sessRes.ok) {
        const sData = await sessRes.json();
        setSessions(Array.isArray(sData.sessions) ? sData.sessions : []);
      }
      setLoading(false);
    } catch {
      router.replace("/login");
    }
  }, [router]);

  useEffect(() => {
    loadSecurityData();
  }, [loadSecurityData]);

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    setError("");
    const res = await fetch("/api/account/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.message || "Unable to change password.");
    } else {
      setMessage("Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
    }
  }

  async function handleStartTotpSetup() {
    setError("");
    setMessage("");
    setRecoveryCodes(null);
    setTotpBusy(true);
    try {
      const res = await fetch("/api/account/totp", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Unable to start two-factor setup.");
      } else {
        setSetupSecret(data.secret);
        setSetupQr(data.qrCodeDataUrl);
      }
    } finally {
      setTotpBusy(false);
    }
  }

  async function handleConfirmTotp(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setTotpBusy(true);
    try {
      const res = await fetch("/api/account/totp", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: verifyCode.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Invalid authenticator code.");
      } else {
        setTotpEnabled(true);
        setSetupSecret(null);
        setSetupQr(null);
        setVerifyCode("");
        setRecoveryCodes(data.recoveryCodes || []);
        setRecoveryRemaining((data.recoveryCodes || []).length);
        setMessage("Two-factor authentication enabled. Save your recovery codes now.");
      }
    } finally {
      setTotpBusy(false);
    }
  }

  async function handleDisableTotp(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setTotpBusy(true);
    try {
      const res = await fetch("/api/account/totp", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password: disablePassword,
          code: disableCode.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Unable to disable two-factor authentication.");
      } else {
        setTotpEnabled(false);
        setShowDisableForm(false);
        setDisablePassword("");
        setDisableCode("");
        setRecoveryCodes(null);
        setRecoveryRemaining(0);
        setMessage("Two-factor authentication disabled.");
      }
    } finally {
      setTotpBusy(false);
    }
  }

  async function handleRevokeSession(sessionId: string) {
    setError("");
    setMessage("");
    setRevokingId(sessionId);
    try {
      const res = await fetch(`/api/account/sessions?id=${encodeURIComponent(sessionId)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Unable to revoke session.");
      } else if (data.revokedCurrent) {
        router.push("/login");
      } else {
        setSessions((prev) => prev.filter((s) => s.id !== sessionId));
        setMessage("Session signed out.");
      }
    } finally {
      setRevokingId(null);
    }
  }

  async function handleLogoutAll() {
    await fetch("/api/account/logout-all", { method: "POST" });
    router.push("/login");
  }

  async function handleDeleteAccount(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/account", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: deletePassword }),
    });
    if (res.ok) {
      router.push("/");
      router.refresh();
    } else {
      const data = await res.json();
      setError(data.message || "Password confirmation failed.");
    }
  }

  if (loading) return <LoadingScreen label="Preparing security settings" />;

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-10">
      <div className="border-b border-[var(--line)] pb-4">
        <Link href="/settings" className="text-xs text-[var(--text)] hover:underline">
          &larr; Back to Settings
        </Link>
        <h1 className="display text-[clamp(32px,4vw,52px)] text-[var(--text)] mt-2">
          Account Security
        </h1>
      </div>

      {message && (
        <div className="p-3 rounded-[14px] bg-[var(--verified-bg)] border border-[var(--verified-text)]/30 text-[var(--verified-text)] text-xs font-medium">
          {message}
        </div>
      )}
      {error && (
        <div className="p-3 rounded-[14px] bg-[var(--risk-high-bg)] border border-[var(--risk-high-text)]/30 text-[var(--risk-high-text)] text-xs font-medium">
          {error}
        </div>
      )}

      {/* Two-Factor Authentication */}
      <section className="vellum-card p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-normal text-[var(--text)]">Two-Factor Authentication</h2>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              Protect your account with a 6-digit authenticator app code and one-time recovery codes.
            </p>
          </div>
          <span
            className={`text-[11px] font-mono uppercase px-2.5 py-1 rounded-[14px] border ${
              totpEnabled
                ? "bg-[var(--verified-bg)] text-[var(--verified-text)] border-[var(--verified-text)]/30"
                : "bg-[var(--surface-raised)] text-[var(--text-secondary)] border-[var(--line)]"
            }`}
          >
            {totpEnabled ? "Enabled" : "Not Enabled"}
          </span>
        </div>

        {!totpEnabled && !setupQr && (
          <button
            type="button"
            disabled={totpBusy}
            onClick={handleStartTotpSetup}
            className="min-h-[44px] px-5 py-2.5 rounded-[14px] bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] text-xs font-semibold uppercase tracking-[0.14em] editorial-transition disabled:opacity-60"
          >
            {totpBusy ? "Preparing..." : "Set Up Two-Factor Authentication"}
          </button>
        )}

        {!totpEnabled && setupQr && setupSecret && (
          <form onSubmit={handleConfirmTotp} className="space-y-4 pt-2 border-t border-[var(--line)]">
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Scan this QR code with Google Authenticator, 1Password, or Authy, or enter the setup key manually, then enter the 6-digit code below.
            </p>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={setupQr}
                alt="Two-factor authentication QR code"
                className="w-40 h-40 rounded-[14px] border border-[var(--line)] bg-white p-2"
              />
              <div className="space-y-2 min-w-0">
                <span className="block text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  Manual Setup Key
                </span>
                <code className="block font-mono text-xs px-3 py-2 rounded-[14px] bg-[var(--bg)] border border-[var(--line)] text-[var(--olive)] break-all">
                  {setupSecret}
                </code>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                inputMode="numeric"
                required
                value={verifyCode}
                onChange={(e) => setVerifyCode(e.target.value)}
                placeholder="Enter 6-digit code"
                className="flex-1 px-3.5 py-2.5 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-sm font-mono text-[var(--text)]"
              />
              <button
                type="submit"
                disabled={totpBusy}
                className="min-h-[44px] px-5 py-2.5 rounded-[14px] bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] text-xs font-semibold uppercase tracking-[0.14em]"
              >
                {totpBusy ? "Verifying..." : "Verify & Enable"}
              </button>
            </div>
          </form>
        )}

        {recoveryCodes && recoveryCodes.length > 0 && (
          <div className="p-4 rounded-[14px] border border-[var(--olive)]/40 bg-[var(--bg)] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--text)]">
                Save Your One-Time Recovery Codes
              </span>
              <button
                type="button"
                onClick={() => navigator.clipboard?.writeText(recoveryCodes.join("\n"))}
                className="text-xs text-[var(--olive)] hover:underline"
              >
                Copy all
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs text-[var(--text)]">
              {recoveryCodes.map((code) => (
                <span key={code} className="px-2 py-1 rounded-[14px] bg-[var(--surface)] border border-[var(--line)] text-center">
                  {code}
                </span>
              ))}
            </div>
          </div>
        )}

        {totpEnabled && (
          <div className="space-y-3 pt-2 border-t border-[var(--line)]">
            <p className="text-xs text-[var(--text-secondary)]">
              Recovery codes remaining: <strong className="text-[var(--text)] font-mono">{recoveryRemaining}</strong>
            </p>
            {!showDisableForm ? (
              <button
                type="button"
                onClick={() => setShowDisableForm(true)}
                className="min-h-[40px] px-4 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] hover:bg-[var(--surface)] text-xs font-medium text-[var(--risk-high-text)]"
              >
                Disable Two-Factor Authentication
              </button>
            ) : (
              <form onSubmit={handleDisableTotp} className="space-y-3">
                <input
                  type="password"
                  required
                  value={disablePassword}
                  onChange={(e) => setDisablePassword(e.target.value)}
                  placeholder="Confirm account password"
                  className="w-full px-3.5 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-xs text-[var(--text)]"
                />
                <input
                  type="text"
                  value={disableCode}
                  onChange={(e) => setDisableCode(e.target.value)}
                  placeholder="Authenticator or recovery code"
                  className="w-full px-3.5 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-xs font-mono text-[var(--text)]"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={totpBusy}
                    className="min-h-[40px] px-4 py-2 rounded-[14px] bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-xs font-medium"
                  >
                    Confirm Disable
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowDisableForm(false)}
                    className="min-h-[40px] px-4 py-2 rounded-[14px] border border-[var(--line)] text-xs text-[var(--text-secondary)]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </section>

      {/* Password Update */}
      <form onSubmit={handlePasswordChange} className="vellum-card p-6 space-y-4">
        <h2 className="text-xl font-normal text-[var(--text)]">Update Password</h2>
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-[var(--text)]">Current Password</label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-sm"
          />
        </div>
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-[var(--text)]">New Password</label>
          <input
            type="password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Minimum 10 characters, with letter & digit"
            className="w-full px-3.5 py-2.5 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-sm"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-[14px] bg-[var(--surface-selected)] text-[var(--text)] border border-[var(--olive)] font-semibold text-xs font-medium"
        >
          Update Password
        </button>
      </form>

      {/* Active Sessions */}
      <section className="vellum-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-normal text-[var(--text)]">Active Sessions</h2>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              Review signed-in browsers and revoke individual sessions or sign out everywhere.
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogoutAll}
            className="min-h-[40px] px-4 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] hover:bg-[var(--surface)] text-xs font-medium text-[var(--text)] shrink-0"
          >
            Sign Out All Devices
          </button>
        </div>

        <div className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
          {sessions.length === 0 ? (
            <p className="py-4 text-xs text-[var(--text-muted)]">
              No tracked active sessions found for this account.
            </p>
          ) : (
            sessions.map((sess) => (
              <div key={sess.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-medium text-[var(--text)]">{sess.device}</span>
                    {sess.isCurrent && (
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-[14px] bg-[var(--verified-bg)] text-[var(--verified-text)] border border-[var(--verified-text)]/30">
                        Current session
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-mono text-[var(--text-muted)]">
                    IP: {sess.ip} · Last active: {new Date(sess.lastSeenAt).toLocaleString()}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={revokingId === sess.id}
                  onClick={() => handleRevokeSession(sess.id)}
                  className="min-h-[36px] px-3 py-1.5 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] hover:bg-[var(--surface-hover)] text-xs text-[var(--risk-high-text)] disabled:opacity-50"
                >
                  {revokingId === sess.id ? "Revoking..." : sess.isCurrent ? "Sign Out" : "Revoke"}
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Delete Account */}
      <form onSubmit={handleDeleteAccount} className="vellum-card p-6 border-[var(--risk-high-text)]/30 space-y-4">
        <div>
          <h2 className="font-bold text-lg font-medium text-[var(--risk-high-text)]">Delete Account</h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Permanently erase your profile, analyses, and consultation records.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="password"
            required
            value={deletePassword}
            onChange={(e) => setDeletePassword(e.target.value)}
            placeholder="Confirm password to delete"
            className="flex-1 px-3.5 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-xs"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-[14px] bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-xs font-medium"
          >
            Permanently Delete
          </button>
        </div>
      </form>
    </div>
  );
}
