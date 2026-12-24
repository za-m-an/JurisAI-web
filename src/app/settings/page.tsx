"use client";

import React, { useEffect, useState } from "react";
import LoadingScreen from "@/components/loading-screen";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme, ThemePreference } from "@/components/theme-provider";

export default function SettingsHubPage() {
  const router = useRouter();
  const { preference, resolved, setPreference } = useTheme();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<{
    fullName: string;
    email: string;
    region: string;
    language: string;
    subscriptionTier: string;
  } | null>(null);
  const [quota, setQuota] = useState<{
    analysesUsedThisMonth: number;
    analysesLimitPerMonth: number;
    chatUsedToday: number;
    chatLimitPerDay: number;
    mattersCount: number;
  } | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.user) {
          router.replace("/login");
          return;
        }
        setUser(data.user);
        setQuota(data.quota || null);
        setLoading(false);
      })
      .catch(() => router.replace("/login"));
  }, [router]);

  if (loading) return <LoadingScreen label="Preparing your settings" />;

  const sections = [
    {
      href: "/settings/profile",
      num: "01",
      tag: "Identity",
      title: "Profile & Avatar",
      desc: "Update your name, organisation, primary region, and upload a custom profile avatar.",
      current: user?.fullName || "Manage profile",
    },
    {
      href: "/settings/language",
      num: "02",
      tag: "Localization",
      title: "Language & Regional Format",
      desc: "Switch application language (English / বাংলা) and regional legal formatting preferences.",
      current: user?.language === "bn" ? "বাংলা (Bengali)" : "English",
    },
    {
      href: "/settings/subscription",
      num: "03",
      tag: "Plan & Billing",
      title: "Subscription & Tier",
      desc: "Review monthly document allowance, upgrade your legal tier, or manage plan limits.",
      current: `${(user?.subscriptionTier || "Standard").toUpperCase()} Plan`,
    },
    {
      href: "/settings/security",
      num: "04",
      tag: "Account Security",
      title: "Password & Account Control",
      desc: "Update your password, revoke all active browser sessions, or permanently delete your account.",
      current: "Protected session",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto pb-12">
      {/* Facebook-style profile header: cover, overlapping avatar, name + meta */}
      <div className="relative mb-10">
        <div aria-hidden="true" className="h-44 sm:h-56 w-full rounded-b-[8px] bg-[var(--surface-selected)] border border-[var(--line)] flex items-end justify-end p-6">
          <span className="flex items-end gap-2 opacity-60">
            <span className="block w-1.5 h-10 bg-[var(--olive)]" />
            <span className="block w-1.5 h-16 bg-[var(--olive)]" />
            <span className="block w-1.5 h-24 bg-[var(--olive)]" />
          </span>
        </div>
        <div className="relative z-10 flex flex-wrap items-end gap-5 px-2 sm:px-6 -mt-12">
          <span className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[var(--surface-selected)] border-4 border-[var(--bg)] text-3xl font-normal text-[var(--olive)] flex items-center justify-center shrink-0">
            {(user?.fullName || "U").split(" ").map((x) => x[0]).slice(0, 2).join("").toUpperCase()}
          </span>
          <span className="min-w-0 pb-1">
            <span className="block text-3xl sm:text-4xl font-normal text-[var(--text)] truncate">{user?.fullName}</span>
            <span className="block mt-1 text-sm text-[var(--text-muted)] truncate">{user?.email} · {user?.region} · {(user?.subscriptionTier || "Standard")} plan</span>
          </span>
          <Link href="/settings/profile" className="ml-auto mb-1 inline-flex min-h-[44px] items-center px-6 rounded-[6px] bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] text-sm font-medium editorial-transition">
            Edit profile
          </Link>
        </div>
      </div>
      {quota && (
        <section aria-label="Usage allowance" className="grid grid-cols-1 sm:grid-cols-3 border-y border-[var(--line)] mb-10">
          <div className="py-6 pr-6 sm:border-r border-[var(--line)]">
            <p className="text-4xl font-normal leading-tight text-[var(--olive)] tabular-nums">{quota.analysesUsedThisMonth}<span className="text-lg text-[var(--text-muted)]"> / {quota.analysesLimitPerMonth >= 9999 ? "Unlimited" : quota.analysesLimitPerMonth}</span></p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">Document analyses this month</p>
          </div>
          <div className="py-6 sm:px-6 sm:border-r border-[var(--line)] border-t sm:border-t-0">
            <p className="text-4xl font-normal leading-tight text-[var(--olive)] tabular-nums">{quota.chatUsedToday}<span className="text-lg text-[var(--text-muted)]"> / {quota.chatLimitPerDay >= 9999 ? "Unlimited" : quota.chatLimitPerDay}</span></p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">Copilot consultations today</p>
          </div>
          <div className="py-6 sm:pl-6 border-t sm:border-t-0 border-[var(--line)]">
            <p className="text-4xl font-normal leading-tight text-[var(--olive)] tabular-nums">{quota.mattersCount}</p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">Matters on record</p>
          </div>
        </section>
      )}
      <header className="space-y-4 pb-10">
        <span className="eyebrow">Preferences</span>
        <h1 className="display text-[clamp(36px,5vw,64px)] text-[var(--text)]">Account settings.</h1>
        <p className="text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
          Appearance, profile, language, subscription, and account security —
          arranged as one quiet index.
        </p>
        {user && (
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
            {user.fullName} · {user.email} · {user.region || "BD"}
          </p>
        )}
      </header>

      {/* Appearance */}
      <section aria-label="Appearance" className="border-t border-[var(--line)] py-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
          <div>
            <span className="eyebrow">Appearance</span>
            <h2 className="mt-3 text-2xl font-normal text-[var(--text)]">Interface theme</h2>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Deep legal navy dark mode is the default — never pure black. Changes persist
              across sessions and open tabs.
            </p>
          </div>
          <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Active: <span className="text-[var(--olive)] capitalize">{resolved}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--line)]" role="radiogroup" aria-label="Interface theme">
          {(
            [
              { id: "dark", label: "Dark — Default", desc: "Deep legal navy surfaces for focused reading", swatch: "#0B1626", ink: "#F3EDE0" },
              { id: "light", label: "Light", desc: "Warm editorial cream paper and charcoal ink", swatch: "#F6F1E7", ink: "#171713" },
              { id: "system", label: "System", desc: "Match your operating system preference", swatch: "linear-gradient(90deg,#0B1626 50%,#F6F1E7 50%)", ink: "#A8B07A" },
            ] as { id: ThemePreference; label: string; desc: string; swatch: string; ink: string }[]
          ).map((opt) => {
            const active = preference === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setPreference(opt.id)}
                className={`min-h-[44px] p-5 text-left border-b sm:border-b-0 sm:border-r last:border-b-0 sm:last:border-r-0 border-[var(--line)] editorial-transition ${
                  active ? "bg-[var(--surface-selected)]" : "bg-[var(--surface)] hover:bg-[var(--surface-hover)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="flex h-14 items-end p-2 border border-[var(--line-strong)] mb-4"
                  style={{ background: opt.swatch }}
                >
                  <span className="text-[12px] font-medium uppercase tracking-[0.14em]" style={{ color: opt.ink }}>
                    Juris AI
                  </span>
                </span>
                <span className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-[var(--text)]">{opt.label}</span>
                  <span aria-hidden="true" className={`w-2 h-2 shrink-0 ${active ? "bg-[var(--olive)]" : "border border-[var(--line-strong)]"}`} />
                </span>
                <span className="block mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">{opt.desc}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Settings index */}
      <section aria-label="Settings sections" className="border-t border-[var(--line)]">
        {sections.map((sec) => (
          <Link key={sec.href} href={sec.href} className="index-row px-2 sm:px-4">
            <span className="font-mono text-[12px] tracking-[0.14em] text-[var(--olive)] pt-1.5">{sec.num}</span>
            <span>
              <span className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {sec.tag} · {sec.current}
              </span>
              <span className="block mt-1.5 text-[clamp(22px,3vw,32px)] font-normal leading-tight text-[var(--text)]">
                {sec.title}
              </span>
              <span className="block mt-2 text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                {sec.desc}
              </span>
            </span>
            <span className="index-arrow text-xl text-[var(--text-muted)] pt-2" aria-hidden="true">→</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
