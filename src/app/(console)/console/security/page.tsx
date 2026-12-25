"use client";

import React, { useEffect, useState } from "react";
import LoadingScreen from "@/components/loading-screen";

export default function ConsoleSecurityPage() {
  const [info, setInfo] = useState<any>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/console/security")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setInfo(d));
  }, []);

  async function handlePasswordUpdate(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setError(null);
    const res = await fetch("/api/console/auth/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.message || "Unable to update password.");
    } else {
      setMessage("Administrator password updated.");
      setCurrentPassword("");
      setNewPassword("");
    }
  }

  return (
    <div className="max-w-2xl space-y-6 pb-10">
      <div className="border-b border-[var(--line)] pb-5">
        <span className="text-[12px] font-mono uppercase tracking-widest text-[var(--olive)]">
          Account Protection
        </span>
        <h1 className="display text-[clamp(32px,4vw,52px)] text-[var(--text)]">
          Administrator Security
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

      <div className="vellum-card p-6 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-lg font-medium text-[var(--text)]">
            Two-Factor Authentication
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            {info?.totpEnabled ? "Active and protecting this console account." : "Not enrolled yet."}
          </p>
        </div>
        <span className="text-[12px] font-mono uppercase px-2.5 py-1 rounded bg-[var(--verified-bg)] text-[var(--verified-text)] border border-[var(--verified-text)]/30">
          {info?.totpEnabled ? "Enabled" : "Optional"}
        </span>
      </div>

      <form onSubmit={handlePasswordUpdate} className="vellum-card p-6 space-y-4">
        <h2 className="font-bold text-lg font-medium text-[var(--text)]">Change Password</h2>
        <input
          type="password"
          required
          placeholder="Current Password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-sm"
        />
        <input
          type="password"
          required
          placeholder="New Password (min 10 chars, letter & digit)"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-sm"
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-[14px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] font-semibold text-xs font-medium"
        >
          Update Password
        </button>
      </form>
    </div>
  );
}
