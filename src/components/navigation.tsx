"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme, ThemePreference } from "@/components/theme-provider";

interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  role: "common" | "business" | "lawyer" | "admin";
  organisation: string | null;
  region?: "BD" | "US" | "EU";
  language?: "en" | "bn";
  avatarUrl?: string | null;
  subscriptionTier?: string;
}

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const { preference, resolved, setPreference, cycleTheme } = useTheme();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);

  const isConsole = pathname.startsWith("/console");

  useEffect(() => {
    if (isConsole) {
      setLoading(false);
      return;
    }

    let active = true;
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active) return;
        setUser(data?.user || null);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [pathname, isConsole]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      drawerCloseRef.current?.focus();
    }
  }, [drawerOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        if (drawerOpen) {
          setDrawerOpen(false);
          menuBtnRef.current?.focus();
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  async function handleSignOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setMenuOpen(false);
    setDrawerOpen(false);
    router.push("/login");
  }

  if (isConsole) {
    return null;
  }

  const isAdmin = user?.role === "admin";
  const initials = user?.fullName
    ? user.fullName
        .split(" ")
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "U";

  const productLinks = [
    { href: "/analyze", label: "Document Analyzer" },
    { href: "/chat", label: "Legal Copilot" },
    { href: "/lawyers", label: "Law Firms" },
  ];

  const isActive = (href: string) =>
    pathname === href ||
    pathname.startsWith(`${href}/`) ||
    (href === "/analyze" && pathname.startsWith("/analyses"));

  const themeLabel =
    preference === "system"
      ? `Theme: System (${resolved})`
      : preference === "dark"
      ? "Theme: Dark"
      : "Theme: Light";

  return (
    <>
      <header
        className={`sticky top-0 z-40 no-print w-full editorial-transition ${
          scrolled
            ? "bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--line)]"
            : "bg-[var(--bg)] border-b border-[var(--line)]/60"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)] h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-6 lg:gap-9 min-w-0">
            <Link
              href={user && !isAdmin ? "/dashboard" : "/"}
              className="flex items-center gap-2.5 shrink-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.jpg"
                alt="Juris AI"
                className="w-8 h-8 rounded-[2px] object-cover border border-[var(--line-strong)]"
              />
              <span className="text-base sm:text-lg font-medium tracking-tight text-[var(--text)] whitespace-nowrap">
                Juris AI
              </span>
            </Link>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
              {productLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-1.5 text-sm whitespace-nowrap editorial-transition ${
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

          {/* Stable right-hand slot to avoid hydration layout shift */}
          <div className="flex items-center justify-end gap-2 sm:gap-3 shrink-0 min-w-[140px] sm:min-w-[200px]">
            <button
              type="button"
              onClick={cycleTheme}
              aria-label={`Switch theme. Current: ${themeLabel}`}
              title={themeLabel}
              className="min-w-[44px] min-h-[44px] px-2.5 rounded-[4px] border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--text-secondary)] hover:text-[var(--text)] flex items-center justify-center gap-1.5 text-xs font-mono editorial-transition"
            >
              {resolved === "dark" ? (
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364l-1.414-1.414M7.05 7.05L5.636 5.636m12.728 0l-1.414 1.414M7.05 16.95l-1.414 1.414M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
              <span className="hidden xl:inline capitalize">{preference}</span>
            </button>

            {loading ? (
              <div className="h-[44px] w-[108px] rounded-[4px] bg-[var(--surface-raised)] border border-[var(--line)]" aria-hidden="true" />
            ) : !user ? (
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 sm:px-5 rounded-[4px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] text-xs sm:text-sm font-semibold whitespace-nowrap editorial-transition"
              >
                <span>Get Started</span>
              </Link>
            ) : (
              <>
                {!isAdmin && (
                  <Link
                    href="/settings"
                    aria-current={pathname.startsWith("/settings") ? "page" : undefined}
                    className={`hidden lg:inline-flex items-center min-h-[44px] px-2 text-sm editorial-transition ${
                      pathname.startsWith("/settings")
                        ? "text-[var(--text)] font-medium underline underline-offset-4 decoration-[var(--olive)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                    }`}
                  >
                    Settings
                  </Link>
                )}

                <div className="relative" ref={menuRef}>
                  <button
                    type="button"
                    onClick={() => setMenuOpen((o) => !o)}
                    className="flex items-center gap-2 min-h-[44px] pl-1.5 pr-2.5 py-1 rounded-[4px] border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)] editorial-transition"
                    aria-label="Account menu"
                    aria-expanded={menuOpen}
                  >
                    {user.avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={user.avatarUrl}
                        alt={user.fullName}
                        className="w-7 h-7 rounded-[2px] object-cover shrink-0"
                      />
                    ) : (
                      <span className="w-7 h-7 rounded-[2px] bg-[var(--surface-selected)] text-[var(--text)] border border-[var(--line-strong)] text-xs font-mono font-medium flex items-center justify-center shrink-0">
                        {initials}
                      </span>
                    )}
                    <span className="hidden sm:inline text-xs font-medium text-[var(--text)] max-w-[96px] xl:max-w-[140px] truncate">
                      {user.fullName}
                    </span>
                  </button>

                  {menuOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-[var(--surface)] border border-[var(--line-strong)] rounded-[4px] shadow-[0_18px_46px_var(--shadow)] py-1.5 z-50">
                      <div className="px-4 py-2.5 border-b border-[var(--line)]">
                        <p className="text-xs font-medium text-[var(--text)] truncate">{user.fullName}</p>
                        <p className="text-xs text-[var(--text-muted)] truncate">{user.email}</p>
                        <span className="inline-block mt-1.5 text-[11px] font-mono uppercase tracking-[0.12em] px-2 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--surface-raised)] text-[var(--olive)]">
                          {user.region || "BD"} · {user.subscriptionTier || "Standard"}
                        </span>
                      </div>

                      <div className="px-4 py-2 border-b border-[var(--line)]">
                        <span className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--text-muted)] mb-1.5">
                          Appearance
                        </span>
                        <div className="grid grid-cols-3 gap-1" role="radiogroup" aria-label="Theme preference">
                          {(["dark", "light", "system"] as ThemePreference[]).map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              role="radio"
                              aria-checked={preference === opt}
                              onClick={() => setPreference(opt)}
                              className={`py-1.5 rounded-[2px] text-[11px] font-mono capitalize editorial-transition ${
                                preference === opt
                                  ? "bg-[var(--surface-selected)] text-[var(--text)] border border-[var(--olive)]"
                                  : "text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)] border border-transparent"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)]">
                        Chambers Overview
                      </Link>
                      <Link href="/settings/profile" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)]">
                        Profile &amp; Preferences
                      </Link>
                      <Link href="/settings/subscription" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)]">
                        Billing &amp; Usage
                      </Link>
                      <Link href="/settings" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)]">
                        All Settings
                      </Link>
                      <div className="border-t border-[var(--line)] mt-1 pt-1">
                        <button
                          type="button"
                          onClick={handleSignOut}
                          className="w-full text-left px-4 py-2 text-xs text-[var(--risk-high-text)] hover:bg-[var(--risk-high-bg)] font-medium"
                        >
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[4px] border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--surface-hover)] editorial-transition"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Height Editorial Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div
            className="fixed inset-0 bg-[var(--overlay)] backdrop-blur-sm"
            onClick={() => {
              setDrawerOpen(false);
              menuBtnRef.current?.focus();
            }}
          />
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[var(--bg-deep)] text-[var(--text)] border-l border-[var(--line-strong)] flex flex-col justify-between p-6 overflow-y-auto">
            <div className="space-y-8">
              <div className="flex items-center justify-between pb-4 border-b border-[var(--line)]">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--olive)]">
                  Juris AI Navigation
                </span>
                <button
                  ref={drawerCloseRef}
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    menuBtnRef.current?.focus();
                  }}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[4px] border border-[var(--line-strong)] text-[var(--text)] hover:bg-[var(--surface-hover)]"
                  aria-label="Close navigation menu"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="divide-y divide-[var(--line)]" aria-label="Mobile navigation">
                {productLinks.map((item, idx) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between py-4 text-xl font-light text-[var(--text)] hover:text-[var(--olive)] editorial-transition"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[var(--olive)]">0{idx + 1}</span>
                  </Link>
                ))}
                {user && !isAdmin && (
                  <>
                    <Link href="/dashboard" onClick={() => setDrawerOpen(false)} className="flex items-center justify-between py-4 text-lg font-light text-[var(--text-secondary)] hover:text-[var(--text)]">
                      <span>Chambers Overview</span>
                    </Link>
                    <Link href="/settings" onClick={() => setDrawerOpen(false)} className="flex items-center justify-between py-4 text-lg font-light text-[var(--text-secondary)] hover:text-[var(--text)]">
                      <span>Settings</span>
                    </Link>
                  </>
                )}
              </nav>

              <div className="pt-2 space-y-2">
                <span className="block font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Appearance
                </span>
                <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Mobile theme preference">
                  {(["dark", "light", "system"] as ThemePreference[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      role="radio"
                      aria-checked={preference === opt}
                      onClick={() => setPreference(opt)}
                      className={`min-h-[44px] rounded-[4px] text-xs font-mono capitalize border editorial-transition ${
                        preference === opt
                          ? "bg-[var(--surface-selected)] text-[var(--text)] border-[var(--olive)]"
                          : "bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--line)]"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--line)] space-y-4">
              {!user ? (
                <Link
                  href="/login"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-center min-h-[48px] w-full rounded-[4px] bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] text-sm font-semibold"
                >
                  Get Started
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex items-center justify-center min-h-[48px] w-full rounded-[4px] border border-[var(--line-strong)] text-[var(--text)] text-sm font-medium hover:bg-[var(--surface-hover)]"
                >
                  Sign Out
                </button>
              )}
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Bangladesh · United States · European Union
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
