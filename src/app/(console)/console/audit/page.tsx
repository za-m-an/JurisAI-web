"use client";

import React, { useEffect, useState } from "react";
import LoadingScreen from "@/components/loading-screen";

export default function ConsoleAuditPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/console/audit")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.logs) setLogs(d.logs);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingScreen label="Loading activity record" />;

  return (
    <div className="space-y-6 pb-10">
      <div className="border-b border-[var(--line)] pb-5">
        <span className="text-[12px] font-mono uppercase tracking-widest text-[var(--olive)]">
          Compliance Ledger
        </span>
        <h1 className="display text-[clamp(32px,4vw,52px)] text-[var(--text)]">
          Platform Activity Log
        </h1>
      </div>

      <div className="vellum-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[var(--line)] bg-[var(--bg)] text-[12px] font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                <th className="py-3 px-5">Timestamp</th>
                <th className="py-3 px-4">Event</th>
                <th className="py-3 px-5">Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {logs.map((l) => (
                <tr key={l.id} className="hover:bg-[var(--surface-raised)]/60">
                  <td className="py-3 px-5 font-mono text-[12px] text-[var(--text-secondary)]">
                    {new Date(l.createdAt).toLocaleString()}
                  </td>
                  <td className="py-3 px-4 font-medium text-[var(--text)]">{l.action}</td>
                  <td className="py-3 px-5 font-mono text-[12px] text-[var(--text-secondary)]">
                    {l.target || ", "}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
