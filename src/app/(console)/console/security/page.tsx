"use client";

import React, { useEffect, useState } from "react";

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
      <div className="border-b border-[#D8D0BF] pb-5">
        <span className="text-[11px] font-mono uppercase tracking-widest text-[#5F6224]">
          Account Protection
        </span>
        <h1 className="text-3xl font-light text-[#101E33]">
          Administrator Security
        </h1>
      </div>

      {message && (
        <div className="p-3 rounded-[4px] bg-[#F0FDF4] border border-[#BBF7D0] text-[#067647] text-xs font-medium">
          {message}
        </div>
      )}
      {error && (
        <div className="p-3 rounded-[4px] bg-[#FEF3F2] border border-[#FECACA] text-[#B42318] text-xs font-medium">
          {error}
        </div>
      )}

      <div className="vellum-card rounded p-6 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-lg font-medium text-[#101E33]">
            Two-Factor Authentication
          </h2>
          <p className="text-xs text-[#5C5A52]">
            {info?.totpEnabled ? "Active and protecting this console account." : "Not enrolled yet."}
          </p>
        </div>
        <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-[#F0FDF4] text-[#067647] border border-[#BBF7D0]">
          {info?.totpEnabled ? "Enabled" : "Optional"}
        </span>
      </div>

      <form onSubmit={handlePasswordUpdate} className="vellum-card rounded p-6 space-y-4">
        <h2 className="font-bold text-lg font-medium text-[#101E33]">Change Password</h2>
        <input
          type="password"
          required
          placeholder="Current Password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D8D0BF] bg-[#F6F1E7] text-sm"
        />
        <input
          type="password"
          required
          placeholder="New Password (min 10 chars, letter & digit)"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D8D0BF] bg-[#F6F1E7] text-sm"
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-[4px] bg-[#E85D1F] hover:bg-[#C94E18] text-white font-semibold text-xs font-medium"
        >
          Update Password
        </button>
      </form>
    </div>
  );
}
