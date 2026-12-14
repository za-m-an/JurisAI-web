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
      <div className="py-20 space-y-4">
        <span className="eyebrow">Administration</span>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
          Loading executive overview…
        </p>
      </div>
    );
  }

  const activeProvider = settings?.["ai.provider_main"] || "openrouter";
  const activeModel = settings?.["ai.model_main"] || "Not Selected";
  const tokenOpt = Boolean(settings?.["ai.token_optimization_enabled"]);

  const metrics = [
    {
      num: "01",
      label: "Registered Users",
      value: String(stats?.usersCount ?? 0),
      href: "/console/users",
      cta: "Manage roles",
    },
    {
      num: "02",
      label: "Analyses Completed",
      value: String(stats?.analysesCount ?? 0),
      href: "/console/audit",
      cta: "View activity",
    },
    {
      num: "03",
      label: "Active AI Provider",
      value: activeProvider,
      detail: activeModel,
      href: "/console/integrations",
      cta: "Configure AI",
    },
    {
      num: "04",
      label: "Token Cost Optimizer",
      value: tokenOpt ? "Enabled" : "Standard",
      href: "/console/integrations",
      cta: "Configure AI",
    },
  ];

  const directory = [
    {
      num: "01",
      tag: "AI & Models",
      title: "Providers & Key Swapping",
      desc: "Hot-swap keys for OpenAI, DeepSeek, Anthropic, Gemini, and OpenRouter, load live models, set the active provider, and toggle the Token Optimizer.",
      href: "/console/integrations",
    },
    {
      num: "02",
      tag: "Accounts",
      title: "User & Role Management",
      desc: "View registered accounts, update user roles, and manage active session access.",
      href: "/console/users",
    },
    {
      num: "03",
      tag: "Representation",
      title: "Law Firms & Counsel Directory",
      desc: "Add and manage regional law firms, practice specialties, notable cases, and chambers contact details.",
      href: "/console/law-firms",
    },
    {
      num: "04",
      tag: "Controls",
      title: "Limits, Security & Audit",
      desc: "Set usage limits, review sessions and two-factor security, and inspect the administrative activity record.",
      href: "/console/settings",
    },
  ];

  return (
    <div className="space-y-14">
      <header className="space-y-4">
        <span className="eyebrow">Administration</span>
        <h1 className="display text-[clamp(36px,5vw,64px)] text-[var(--text)]">
          Executive overview.
        </h1>
        <p className="text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
          Manage AI providers, user roles, regional law firms, and cost controls —
          quietly, from one index.
        </p>
      </header>

      {/* Metrics as a hairline ledger, not dashboard cards */}
      <section aria-label="Key metrics" className="border-t border-[var(--line)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((m) => (
            <div
              key={m.num}
              className="py-7 pr-6 border-b border-[var(--line)] sm:[&:nth-child(odd)]:border-r xl:border-r xl:last:border-r-0 xl:pl-6 xl:first:pl-0"
            >
              <p className="flex items-baseline gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                <span className="text-[var(--olive)]">{m.num}</span> {m.label}
              </p>
              <p className="mt-4 text-[clamp(28px,3vw,40px)] font-light leading-none text-[var(--text)] capitalize truncate tabular-nums">
                {m.value}
              </p>
              {m.detail && (
                <p className="mt-2 font-mono text-[11px] text-[var(--text-muted)] truncate">{m.detail}</p>
              )}
              <Link
                href={m.href}
                className="mt-4 inline-block text-xs text-[var(--text-secondary)] hover:text-[var(--olive)] editorial-transition"
              >
                {m.cta} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Directory index */}
      <section aria-label="Console directory">
        <div className="flex items-baseline justify-between gap-4 pb-2">
          <span className="eyebrow">Directory</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
            04 Sections
          </span>
        </div>
        <div className="border-t border-[var(--line)]">
          {directory.map((item) => (
            <Link key={item.num} href={item.href} className="index-row group px-2 sm:px-4">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[var(--olive)] pt-1.5">
                {item.num}
              </span>
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  {item.tag}
                </span>
                <span className="block mt-1.5 text-[clamp(22px,3vw,34px)] font-light leading-tight text-[var(--text)]">
                  {item.title}
                </span>
                <span className="block mt-2 text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                  {item.desc}
                </span>
              </span>
              <span className="index-arrow text-xl text-[var(--text-muted)] pt-2" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
