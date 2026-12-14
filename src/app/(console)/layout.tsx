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
      <div className="min-h-screen bg-[#F6F1E7] text-[#171713] flex flex-col font-sans">
        <header className="bg-[#101E33] text-[#F6F1E7] border-b border-[#1B2F4D]">
          <div className="max-w-[1280px] mx-auto px-[clamp(20px,5vw,48px)] h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.jpg"
                alt="Juris AI"
                className="w-7 h-7 rounded-[2px] object-cover border border-[#F6F1E7]/20"
              />
              <span className="font-medium text-base text-[#F6F1E7] tracking-tight">
                Juris AI · Executive Console
              </span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A6A84F]">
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
      <div className="min-h-screen bg-[#F6F1E7] text-[#5C5A52] font-mono text-xs flex items-center justify-center">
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
    <div className="min-h-screen bg-[#F6F1E7] text-[#171713] font-sans flex flex-col overflow-x-hidden">
      <header className="sticky top-0 z-40 bg-[#101E33] text-[#F6F1E7] border-b border-[#1B2F4D]">
        <div className="max-w-[1280px] mx-auto px-[clamp(20px,5vw,48px)] py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link href="/console" className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.jpg"
                alt="Juris AI"
                className="w-7 h-7 rounded-[2px] object-cover border border-[#F6F1E7]/20"
              />
              <span className="font-medium text-base text-[#F6F1E7] tracking-tight">
                Juris AI Console
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-5">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-1.5 text-xs editorial-transition ${
                      active
                        ? "text-[#F6F1E7] font-medium after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#A6A84F]"
                        : "text-[#F6F1E7]/70 hover:text-[#F6F1E7]"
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
            className="min-h-[38px] px-4 py-1.5 rounded-[4px] border border-[#F6F1E7]/25 hover:border-[#F6F1E7] text-[#F6F1E7] text-xs font-medium editorial-transition"
          >
            Sign Out
          </button>

          <nav className="lg:hidden w-full flex items-center gap-2 overflow-x-auto pt-1 pb-0.5">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`shrink-0 min-h-[38px] flex items-center px-3 py-1.5 rounded-[4px] text-xs font-medium editorial-transition ${
                    active
                      ? "bg-[#7A7D2E] text-[#F6F1E7]"
                      : "text-[#F6F1E7]/75 border border-[#F6F1E7]/15 hover:text-[#F6F1E7]"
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
