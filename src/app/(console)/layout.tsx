"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme, ThemePreference } from "@/components/theme-provider";
import Wordmark from "@/components/wordmark";
import LoadingScreen from "@/components/loading-screen";

const NAV_ITEMS = [
  { label: "Overview", href: "/console", note: "Executive summary" },
  { label: "AI & Models", href: "/console/integrations", note: "Providers and keys" },
  { label: "Users & Roles", href: "/console/users", note: "Accounts and access" },
  { label: "Law Firms", href: "/console/law-firms", note: "Counsel directory" },
  { label: "Limits", href: "/console/settings", note: "Quotas and controls" },
  { label: "Security", href: "/console/security", note: "Sessions and 2FA" },
  { label: "Audit", href: "/console/audit", note: "Activity record" },
];

/**
 * Admin console in the same Shanta editorial language as the public site:
 * a quiet numbered sidebar index with hairlines, deep-navy surfaces, and
 * oversized light headings inside each section. No generic dashboard chrome.
 */
export default function ConsoleLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { preference, resolved, setPreference, toggleThemeAt } = useTheme();
  const [loading, setLoading] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isLoginPage = pathname === "/console/login";

  useEffect(() => {
    if (isLoginPage) {
      setLoading(false);
      return;
    }
    fetch("/api/console/security")
      .then((r) => {
        if (!r.ok) {
          router.replace("/console/login");
          return null;
        }
        return r.json();
      })
      .catch(() => router.replace("/console/login"))
      .finally(() => setLoading(false));
  }, [isLoginPage, router]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setDrawerOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  async function handleSignOut() {
    await fetch("/api/console/auth/logout", { method: "POST" });
    router.replace("/console/login");
  }

  if (isLoginPage) {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col font-sans">
        <header className="border-b border-[var(--line)]">
          <div className="max-w-[1440px] mx-auto px-[clamp(20px,4vw,64px)] h-[68px] flex items-center justify-between gap-4">
            <Link href="/" aria-label="Juris AI home"><Wordmark  /></Link>
            <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--olive)]">
              Admin only
            </span>
          </div>
        </header>
        <main className="flex-1 flex items-center justify-center p-4 sm:p-8">{children}</main>
      </div>
    );
  }

  if (loading) return <LoadingScreen full label="Verifying administrative session" />;

  const activeItem =
    NAV_ITEMS.find((i) => pathname === i.href) ||
    NAV_ITEMS.find((i) => i.href !== "/console" && pathname.startsWith(i.href));

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="px-6 pt-7 pb-6 border-b border-[var(--line)]">
        <Link href="/console" aria-label="Juris AI console"><Wordmark  /></Link>
        <p className="mt-5 text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Administration
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto py-4" aria-label="Admin console navigation">
        <p className="px-6 pb-2 text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Index
        </p>
        {NAV_ITEMS.map((item) => {
          const active = activeItem?.href === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              data-active={active}
              className="admin-link text-[15px]"
            >
              <span>
                <span className="block leading-tight">{item.label}</span>
                <span className="block mt-0.5 text-[12px] text-[var(--text-muted)]">{item.note}</span>
              </span>
              {active && <span aria-hidden="true" className="ml-auto text-[var(--olive)]">→</span>}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[var(--line)] px-6 py-5 space-y-5">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2.5">
            Appearance
          </p>
          <div className="grid grid-cols-3 border border-[var(--line)]" role="radiogroup" aria-label="Theme preference">
            {(["dark", "light", "system"] as ThemePreference[]).map((opt) => (
              <button
                key={opt}
                type="button"
                role="radio"
                aria-checked={preference === opt}
                onClick={() => setPreference(opt)}
                className={`min-h-[40px] text-[12px] font-mono uppercase tracking-[0.12em] border-r last:border-r-0 border-[var(--line)] editorial-transition ${
                  preference === opt
                    ? "bg-[var(--surface-selected)] text-[var(--olive)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="text-xs text-[var(--text-secondary)] hover:text-[var(--olive)] editorial-transition">
            View site →
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="min-h-[40px] px-4 rounded-[14px] border border-[var(--line-strong)] text-xs font-medium text-[var(--text)] hover:border-[var(--olive)] hover:bg-[var(--surface-hover)] editorial-transition"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] font-sans lg:grid lg:grid-cols-[320px_minmax(0,1fr)]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block sticky top-0 h-screen bg-[var(--bg-deep)] border-r border-[var(--line)]">
        {sidebar}
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin navigation">
          <div className="absolute inset-0 bg-[var(--overlay)]" onClick={() => setDrawerOpen(false)} />
          <aside className="drawer-in absolute top-0 left-0 bottom-0 w-full max-w-[320px] bg-[var(--bg-deep)] border-r border-[var(--line-strong)]">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[14px] border border-[var(--line-strong)]"
              aria-label="Close admin navigation"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="min-w-0 flex flex-col min-h-screen">
        {/* Mobile / section top bar */}
        <header className="sticky top-0 z-40 bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--line)]">
          <div className="px-4 sm:px-6 lg:px-[clamp(28px,4vw,56px)] h-[60px] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden min-w-[44px] min-h-[44px] flex flex-col items-center justify-center gap-[5px] rounded-[14px] border border-[var(--line)]"
                aria-label="Open admin navigation"
                aria-expanded={drawerOpen}
              >
                <span className="block w-5 h-px bg-current" aria-hidden="true" />
                <span className="block w-5 h-px bg-[var(--olive)]" aria-hidden="true" />
                <span className="block w-3.5 h-px bg-current" aria-hidden="true" />
              </button>
              <p className="truncate text-[16px] font-medium">Admin · {activeItem?.label || "Overview"}</p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <Link href="/dashboard" className="hidden min-h-[48px] items-center text-[15px] font-medium hover:text-[var(--brass)] sm:inline-flex">Back to app</Link>
              <button type="button" onClick={(e)=>toggleThemeAt(e.clientX,e.clientY)} aria-label={`Switch to ${resolved==="dark"?"light":"dark"} theme`} className="grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-[var(--brass)] text-[19px] text-[var(--brass)]">{resolved==="dark"?"☀":"☾"}</button>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-[clamp(28px,4vw,56px)] py-6 lg:py-10">
          {children}
        </main>

        <footer className="border-t border-[var(--line)] px-4 sm:px-6 lg:px-[clamp(28px,4vw,56px)] py-5 flex flex-wrap gap-3 items-center justify-between text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
          <span>Juris AI Admin</span>
          <span>Admin</span>
        </footer>
      </div>
    </div>
  );
}
