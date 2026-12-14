"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function ConsoleLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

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

  async function handleSignOut() {
    await fetch("/api/console/auth/logout", { method: "POST" });
    router.replace("/console/login");
  }

  if (isLoginPage) {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col font-sans">
        <header className="bg-[var(--bg-deep)] text-[var(--text)] border-b border-[var(--line)]">
          <div className="max-w-[1280px] mx-auto px-[clamp(20px,5vw,48px)] h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.jpg"
                alt="Juris AI"
                className="w-7 h-7 rounded-[2px] object-cover border border-[var(--line-strong)]"
              />
              <span className="font-medium text-base text-[var(--text)] tracking-tight">
                Juris AI · Executive Console
              </span>
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--olive)]">
              Authorized Personnel Only
            </span>
          </div>
        </header>
        <main className="flex-1 flex items-center justify-center p-4 sm:p-6">{children}</main>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text-muted)] font-mono text-xs flex items-center justify-center">
        Verifying administrative session...
      </div>
    );
  }

  const navItems = [
    { label: "Overview", href: "/console" },
    { label: "AI & Models", href: "/console/integrations" },
    { label: "Users & Roles", href: "/console/users" },
    { label: "Law Firms", href: "/console/law-firms" },
    { label: "Limits", href: "/console/settings" },
    { label: "Security", href: "/console/security" },
    { label: "Audit", href: "/console/audit" },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] font-sans flex flex-col overflow-x-hidden">
      <header className="sticky top-0 z-40 bg-[var(--bg-deep)] text-[var(--text)] border-b border-[var(--line)]">
        <div className="max-w-[1280px] mx-auto px-[clamp(20px,5vw,48px)] py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link href="/console" className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.jpg"
                alt="Juris AI"
                className="w-7 h-7 rounded-[2px] object-cover border border-[var(--line-strong)]"
              />
              <span className="font-medium text-base text-[var(--text)] tracking-tight">
                Juris AI Console
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-5" aria-label="Admin console navigation">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-1.5 text-xs editorial-transition ${
                      active
                        ? "text-[var(--text)] font-medium after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[var(--olive)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="min-h-[40px] px-4 py-1.5 rounded-[4px] border border-[var(--line-strong)] hover:bg-[var(--surface-hover)] text-[var(--text)] text-xs font-medium editorial-transition"
          >
            Sign Out
          </button>

          <nav className="lg:hidden w-full flex items-center gap-2 overflow-x-auto pt-1 pb-0.5" aria-label="Mobile admin navigation">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`shrink-0 min-h-[40px] flex items-center px-3 py-1.5 rounded-[4px] text-xs font-medium editorial-transition ${
                    active
                      ? "bg-[var(--surface-selected)] text-[var(--text)] border border-[var(--olive)]"
                      : "text-[var(--text-secondary)] border border-[var(--line)] hover:text-[var(--text)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-[clamp(20px,5vw,48px)] py-8 space-y-6">
        {children}
      </main>
    </div>
  );
}
