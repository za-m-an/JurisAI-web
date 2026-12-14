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
      <div className="py-16 text-center text-xs font-mono uppercase tracking-wider text-[#5C5A52]">
        Loading Executive Overview...
      </div>
    );
  }

  const activeProvider = settings?.["ai.provider_main"] || "openrouter";
  const activeModel = settings?.["ai.model_main"] || "Not Selected";
  const tokenOpt = Boolean(settings?.["ai.token_optimization_enabled"]);

  return (
    <div className="space-y-8">
      <div className="space-y-1 border-b border-[#D8D0BF] pb-5">
        <span className="text-[11px] font-mono uppercase tracking-widest text-[#5F6224]">
          Administration
        </span>
        <h1 className="text-3xl font-light text-[#101E33]">
          Executive Overview
        </h1>
        <p className="text-sm text-[#5C5A52]">
          Manage AI providers, user roles, regional law firms, and cost controls.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="vellum-card rounded p-5 space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#5C5A52]">
            Registered Users
          </span>
          <div className="text-3xl font-semibold text-[#101E33]">
            {stats?.usersCount ?? 0}
          </div>
          <Link href="/console/users" className="text-xs text-[#101E33] hover:underline inline-block pt-1">
            Manage Roles &rarr;
          </Link>
        </div>

        <div className="vellum-card rounded p-5 space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#5C5A52]">
            Analyses Completed
          </span>
          <div className="text-3xl font-semibold text-[#101E33]">
            {stats?.analysesCount ?? 0}
          </div>
          <Link href="/console/audit" className="text-xs text-[#101E33] hover:underline inline-block pt-1">
            View Activity &rarr;
          </Link>
        </div>

        <div className="vellum-card rounded p-5 space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#5C5A52]">
            Active AI Provider
          </span>
          <div className="text-xl font-semibold text-[#101E33] capitalize truncate">
            {activeProvider}
          </div>
          <div className="text-[11px] font-mono text-[#5C5A52] truncate">{activeModel}</div>
        </div>

        <div className="vellum-card rounded p-5 space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#5C5A52]">
            Token Cost Optimizer
          </span>
          <div className="text-xl font-semibold text-[#101E33]">
            {tokenOpt ? "Enabled" : "Standard"}
          </div>
          <Link href="/console/integrations" className="text-xs text-[#101E33] hover:underline inline-block pt-1">
            Configure AI &rarr;
          </Link>
        </div>
      </div>

      {/* Quick Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Link
          href="/console/integrations"
          className="vellum-card rounded p-6 hover:border-[#101E33]/50 editorial-transition space-y-2"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#5F6224]">
            01 — AI &amp; Models
          </span>
          <h2 className="font-light text-xl font-medium text-[#101E33]">
            Providers &amp; Key Swapping
          </h2>
          <p className="text-xs text-[#5C5A52] leading-relaxed">
            Hot-swap keys for OpenAI, DeepSeek, Anthropic, Gemini, and OpenRouter,
            load live models, set active provider, and toggle Token Optimizer.
          </p>
        </Link>

        <Link
          href="/console/users"
          className="vellum-card rounded p-6 hover:border-[#101E33]/50 editorial-transition space-y-2"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#5F6224]">
            02 — Accounts
          </span>
          <h2 className="font-light text-xl font-medium text-[#101E33]">
            User &amp; Role Management
          </h2>
          <p className="text-xs text-[#5C5A52] leading-relaxed">
            View registered accounts, update user roles, and manage active session
            access.
          </p>
        </Link>

        <Link
          href="/console/law-firms"
          className="vellum-card rounded p-6 hover:border-[#101E33]/50 editorial-transition space-y-2"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#5F6224]">
            03 — Representation
          </span>
          <h2 className="font-light text-xl font-medium text-[#101E33]">
            Law Firms &amp; Counsel Directory
          </h2>
          <p className="text-xs text-[#5C5A52] leading-relaxed">
            Directly add and manage regional law firms, practice specialties,
            notable cases, and chambers contact details.
          </p>
        </Link>
      </div>
    </div>
  );
}
