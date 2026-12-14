"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function ConsoleOverviewPage() {
  const [stats, setStats] = useState<any>(null);
  const [settings, setSettings] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/console/stats").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/console/settings").then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([sData, cfgData]) => {
        if (sData) setStats(sData);
        if (cfgData?.settings) setSettings(cfgData.settings);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="py-16 text-center text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
        Loading Executive Overview...
      </div>
    );
  }

  const activeProvider = settings?.["ai.provider_main"] || "openrouter";
  const activeModel = settings?.["ai.model_main"] || "Not Selected";
  const tokenOpt = Boolean(settings?.["ai.token_optimization_enabled"]);

  return (
    <div className="space-y-8">
      <div className="space-y-1 border-b border-[var(--line)] pb-5">
        <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--olive)]">
          Administration
        </span>
        <h1 className="text-3xl font-light text-[var(--text)]">
          Executive Overview
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Manage AI providers, user roles, regional law firms, and cost controls.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="vellum-card rounded p-5 space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-secondary)]">
            Registered Users
          </span>
          <div className="text-3xl font-semibold text-[var(--text)]">
            {stats?.usersCount ?? 0}
          </div>
          <Link href="/console/users" className="text-xs text-[var(--text)] hover:underline inline-block pt-1">
            Manage Roles &rarr;
          </Link>
        </div>

        <div className="vellum-card rounded p-5 space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-secondary)]">
            Analyses Completed
          </span>
          <div className="text-3xl font-semibold text-[var(--text)]">
            {stats?.analysesCount ?? 0}
          </div>
          <Link href="/console/audit" className="text-xs text-[var(--text)] hover:underline inline-block pt-1">
            View Activity &rarr;
          </Link>
        </div>

        <div className="vellum-card rounded p-5 space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-secondary)]">
            Active AI Provider
          </span>
          <div className="text-xl font-semibold text-[var(--text)] capitalize truncate">
            {activeProvider}
          </div>
          <div className="text-[11px] font-mono text-[var(--text-secondary)] truncate">{activeModel}</div>
        </div>

        <div className="vellum-card rounded p-5 space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-secondary)]">
            Token Cost Optimizer
          </span>
          <div className="text-xl font-semibold text-[var(--text)]">
            {tokenOpt ? "Enabled" : "Standard"}
          </div>
          <Link href="/console/integrations" className="text-xs text-[var(--text)] hover:underline inline-block pt-1">
            Configure AI &rarr;
          </Link>
        </div>
      </div>

      {/* Quick Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Link
          href="/console/integrations"
          className="vellum-card rounded p-6 hover:border-[var(--olive)]/50 editorial-transition space-y-2"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--olive)]">
            01 — AI &amp; Models
          </span>
          <h2 className="font-light text-xl font-medium text-[var(--text)]">
            Providers &amp; Key Swapping
          </h2>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Hot-swap keys for OpenAI, DeepSeek, Anthropic, Gemini, and OpenRouter,
            load live models, set active provider, and toggle Token Optimizer.
          </p>
        </Link>

        <Link
          href="/console/users"
          className="vellum-card rounded p-6 hover:border-[var(--olive)]/50 editorial-transition space-y-2"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--olive)]">
            02 — Accounts
          </span>
          <h2 className="font-light text-xl font-medium text-[var(--text)]">
            User &amp; Role Management
          </h2>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            View registered accounts, update user roles, and manage active session
            access.
          </p>
        </Link>

        <Link
          href="/console/law-firms"
          className="vellum-card rounded p-6 hover:border-[var(--olive)]/50 editorial-transition space-y-2"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--olive)]">
            03 — Representation
          </span>
          <h2 className="font-light text-xl font-medium text-[var(--text)]">
            Law Firms &amp; Counsel Directory
          </h2>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Directly add and manage regional law firms, practice specialties,
            notable cases, and chambers contact details.
          </p>
        </Link>
      </div>
    </div>
  );
}
