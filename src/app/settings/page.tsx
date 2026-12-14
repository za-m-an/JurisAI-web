"use client";

import React, { useEffect, useState } from "react";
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

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.user) {
          router.replace("/login");
          return;
        }
        setUser(data.user);
        setLoading(false);
      })
      .catch(() => router.replace("/login"));
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
          Loading Settings...
        </div>
      </div>
    );
  }

  const sections = [
    {
      href: "/settings/profile",
      tag: "01 — Identity",
      title: "Profile & Avatar",
      desc: "Update your name, organisation, primary region, and upload a custom profile avatar.",
      current: user?.fullName || "Manage Profile",
    },
    {
      href: "/settings/language",
      tag: "02 — Localization",
      title: "Language & Regional Format",
      desc: "Switch application language (English / বাংলা) and regional legal formatting preferences.",
      current: user?.language === "bn" ? "বাংলা (Bengali)" : "English",
    },
    {
      href: "/settings/subscription",
      tag: "03 — Plan & Billing",
      title: "Subscription & Tier",
      desc: "Review monthly document allowance, upgrade your legal tier, or manage plan limits.",
      current: `${(user?.subscriptionTier || "Standard").toUpperCase()} Plan`,
    },
    {
      href: "/settings/security",
      tag: "04 — Account Security",
      title: "Password & Account Control",
      desc: "Update your password, revoke all active browser sessions, or permanently delete your account.",
      current: "Protected Session",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div className="space-y-2 border-b border-[var(--line)] pb-6">
        <span className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--olive)]">
          Preferences
        </span>
        <h1 className="text-3xl sm:text-4xl font-light text-[var(--text)]">
          Account Settings
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Manage appearance, profile, language, subscription, and account security.
        </p>
      </div>

      {/* Appearance Section (Dark default / Light / System) */}
      <section className="vellum-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--line)] pb-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--olive)]">
              Appearance
            </span>
            <h2 className="text-xl font-normal text-[var(--text)] mt-0.5">
              Interface Theme
            </h2>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              Deep legal navy dark mode is the default. Changes persist across sessions and open tabs.
            </p>
          </div>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            Active: <strong className="text-[var(--text)] capitalize">{resolved}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Interface theme">
          {([
            { id: "dark" as ThemePreference, label: "Dark (Default)", desc: "Deep legal navy surfaces for focused reading" },
            { id: "light" as ThemePreference, label: "Light", desc: "Warm editorial cream paper and charcoal ink" },
            { id: "system" as ThemePreference, label: "System", desc: "Match your operating system preference" },
          ]).map((opt) => {
            const active = preference === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setPreference(opt.id)}
                className={`p-4 rounded-[4px] border text-left min-h-[44px] editorial-transition ${
                  active
                    ? "border-[var(--olive)] bg-[var(--surface-selected)]"
                    : "border-[var(--line)] bg-[var(--surface-raised)] hover:bg-[var(--surface-hover)]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[var(--text)]">{opt.label}</span>
                  <span className={`w-2.5 h-2.5 rounded-full ${active ? "bg-[var(--olive)]" : "border border-[var(--line-strong)]"}`} />
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-1">{opt.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {sections.map((sec) => (
          <Link
            key={sec.href}
            href={sec.href}
            className="vellum-card rounded p-6 flex flex-col justify-between hover:border-[var(--olive)]/50 editorial-transition group"
          >
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--olive)]">
                {sec.tag}
              </span>
              <h2 className="font-light text-xl font-medium text-[var(--text)] group-hover:text-[var(--text)] editorial-transition">
                {sec.title}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{sec.desc}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-[var(--line)] flex items-center justify-between text-xs">
              <span className="font-mono text-[11px] text-[var(--text-secondary)]">{sec.current}</span>
              <span className="font-medium text-[var(--text)]">Open &rarr;</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
