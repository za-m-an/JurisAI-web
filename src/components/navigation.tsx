"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme, ThemePreference } from "@/components/theme-provider";
import Wordmark from "@/components/wordmark";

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

/**
 * Navigation in Shanta Holdings' language, adapted for Juris AI:
 * a tall quiet header on the page canvas — two-line wordmark left,
 * theme pill + MENU (two olive strokes, no box) right — opening a
 * deep-navy right drawer (~38% desktop) with one calm column of links,
 * olive hover, and an in-place second level for account options.
 * Dark surfaces are deep legal navy, never pure black/charcoal.
 */
export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const { preference, resolved, setPreference } = useTheme();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [panelView, setPanelView] = useState<"main" | "account">("main");
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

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
        if (active) setUser(data?.user || null);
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

  const closePanel = useCallback(() => {
    setPanelOpen(false);
    setPanelView("main");
    menuBtnRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!panelOpen) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closePanel();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [panelOpen, closePanel]);

  useEffect(() => {
    setPanelOpen(false);
    setPanelView("main");
  }, [pathname]);

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Continue to login even if the request fails.
    }
    setUser(null);
    setPanelOpen(false);
    setPanelView("main");
    router.push("/login");
  }

  if (isConsole) return null;

  const isAdmin = user?.role === "admin";
  const initials = user?.fullName
    ? user.fullName.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase()
    : "U";

  const isActive = (href: string) =>
    pathname === href ||
    pathname.startsWith(`${href}/`) ||
    (href === "/analyze" && pathname.startsWith("/analyses"));

  const mainLinks = [
    { href: "/analyze", label: "Document Analyzer" },
    { href: "/chat", label: "Legal Copilot" },
    { href: "/lawyers", label: "Law Firms" },
    ...(user && !isAdmin
      ? [{ href: "/dashboard", label: "Chambers Overview" }]
      : []),
  ];

  const accountLinks = user
    ? [
        { href: "/settings/profile", label: "Profile & Preferences" },
        { href: "/settings/language", label: "Language & Region" },
        { href: "/settings/subscription", label: "Billing & Usage" },
        { href: "/settings/security", label: "Password & Security" },
        { href: "/settings", label: "All Settings" },
      ]
    : [
        { href: "/login", label: "Sign In" },
        { href: "/register", label: "Create Account" },
      ];

  const drawerLinkClass = (active: boolean) =>
    `flex items-center justify-between gap-4 py-[18px] text-[19px] leading-snug editorial-transition ${
      active ? "text-[var(--olive)]" : "text-[var(--text)] hover:text-[var(--olive)]"
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 no-print w-full editorial-transition ${
          scrolled
            ? "bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--line)]"
            : "bg-[var(--bg)] border-b border-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-[clamp(40px,6.5vw,96px)] h-[84px] lg:h-[104px] flex items-center justify-between gap-6">
          <Link
            href={user && !isAdmin ? "/dashboard" : "/"}
            className="flex items-center gap-3.5 shrink-0"
            aria-label="Juris AI home"
          >
            <Wordmark />
          </Link>

          <div className="flex items-center gap-6 sm:gap-9 shrink-0">
            {/* Theme pill, Shanta-style */}
            <button
              type="button"
              onClick={() => setPreference(resolved === "dark" ? "light" : "dark")}
              className="hidden sm:flex items-center gap-2.5 min-h-[44px] editorial-transition"
              aria-label={`Switch to ${resolved === "dark" ? "light" : "dark"} theme`}
              aria-pressed={resolved === "dark"}
            >
              <span className="text-[12px] uppercase tracking-[0.14em] text-[var(--text)]">
                {resolved === "dark" ? "Dark" : "Light"}
              </span>
              <span
                aria-hidden="true"
                className="relative block w-9 h-5 rounded-full border border-[var(--line-strong)]"
              >
                <span
                  className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[var(--olive)] editorial-transition ${
                    resolved === "dark" ? "left-[18px]" : "left-[3px]"
                  }`}
                />
              </span>
            </button>

            {loading && (
              <span className="hidden md:block w-16 h-3 rounded-full bg-[var(--surface-selected)] animate-pulse" aria-hidden="true" />
            )}
            {!loading && !user && (
              <Link
                href="/login"
                className="hidden md:inline text-[12px] uppercase tracking-[0.14em] text-[var(--text)] hover:text-[var(--olive)] editorial-transition py-3"
              >
                Sign In
              </Link>
            )}


            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => {
                setPanelView("main");
                setPanelOpen(true);
              }}
              className="flex items-center gap-3 min-h-[44px] editorial-transition"
              aria-label="Open menu"
              aria-expanded={panelOpen}
              aria-haspopup="dialog"
            >
              <span className="text-[12px] uppercase tracking-[0.14em] text-[var(--text)]">Menu</span>
              <span className="flex flex-col gap-[6px]" aria-hidden="true">
                <span className="block w-6 h-[2px] bg-[var(--olive)]" />
                <span className="block w-4 h-[2px] bg-[var(--olive)]" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Right drawer — options panel */}
      {panelOpen && (
        <div className="fixed inset-0 z-50 no-print" role="dialog" aria-modal="true" aria-label="Menu and options">
          <div className="absolute inset-0 bg-[var(--overlay)]" onClick={closePanel} aria-hidden="true" />
          <div
            ref={panelRef}
            className="options-panel absolute top-0 right-0 bottom-0 w-full sm:w-[520px] sm:max-w-[92vw] bg-[var(--bg-deep)] text-[var(--text)] overflow-y-auto shadow-[-24px_0_64px_var(--shadow)]"
          >
            <div className="px-7 sm:px-14 pt-8 pb-12 min-h-full flex flex-col">
              <div className="flex items-center justify-between gap-4">
                {panelView === "account" ? (
                  <button
                    type="button"
                    onClick={() => setPanelView("main")}
                    className="min-h-[44px] text-[12px] uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--olive)] editorial-transition"
                  >
                    ‹ Back
                  </button>
                ) : (
                  <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    BD · US · EU
                  </span>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closePanel}
                  className="min-h-[44px] flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--olive)] editorial-transition"
                  aria-label="Close menu"
                >
                  Close
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                    <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              {panelView === "main" ? (
                <>
                  {user && (
                    <div className="panel-item mt-10 pb-8 border-b border-[var(--line)]">
                      <div className="flex items-center gap-4">
                        {user.avatarUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={user.avatarUrl} alt="" className="w-14 h-14 rounded-[2px] object-cover border border-[var(--line-strong)]" />
                        ) : (
                          <span className="w-14 h-14 rounded-[2px] bg-[var(--surface-selected)] border border-[var(--olive)] text-lg font-normal text-[var(--olive)] flex items-center justify-center">
                            {initials}
                          </span>
                        )}
                        <span className="min-w-0">
                          <span className="block text-xl font-normal truncate">{user.fullName}</span>
                          <span className="block text-sm text-[var(--text-muted)] truncate">{user.email}</span>
                          <span className="block mt-1 text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--olive)]">
                            {user.region || "BD"} · {user.subscriptionTier || "Standard"} · {user.role}
                          </span>
                        </span>
                      </div>
                      <Link href="/settings/profile" className="mt-5 inline-flex min-h-[44px] items-center text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)] hover:text-[var(--olive)] editorial-transition">
                        View profile →
                      </Link>
                    </div>
                  )}
                  <nav className="mt-6" aria-label="Menu">
                    {mainLinks.map((item, i) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={`${drawerLinkClass(isActive(item.href))} panel-item`}
                        style={{ animationDelay: `${80 + i * 60}ms` }}
                      >
                        {item.label}
                        <span aria-hidden="true" className="text-[var(--text-muted)]">›</span>
                      </Link>
                    ))}
                  </nav>

                  <div className="mt-10 pt-8 border-t border-[var(--line)]">
                    <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {user ? "Account & Settings" : "Account"}
                    </p>
                    <nav className="mt-2" aria-label="Account and settings">
                      {accountLinks.map((item, i) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-current={pathname === item.href ? "page" : undefined}
                          className={`flex items-center justify-between gap-4 py-[14px] text-[17px] panel-item editorial-transition ${pathname === item.href ? "text-[var(--olive)]" : "text-[var(--text)] hover:text-[var(--olive)]"}`}
                          style={{ animationDelay: `${140 + i * 50}ms` }}
                        >
                          {item.label}
                          <span aria-hidden="true" className="text-[var(--text-muted)]">›</span>
                        </Link>
                      ))}
                      {user && (
                        <button type="button" onClick={handleSignOut} disabled={signingOut} aria-busy={signingOut} className="panel-item py-[14px] disabled:opacity-60 text-[17px] text-[var(--risk-high-text)] hover:opacity-80 editorial-transition text-left">
                          {signingOut ? "Signing out..." : "Sign Out"}
                        </button>
                      )}
                    </nav>
                  </div>

                  {!user && !loading && (
                    <Link
                      href="/register"
                      className="panel-item mt-10 inline-flex items-center justify-center min-h-[52px] px-7 rounded-[2px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] text-sm font-semibold editorial-transition self-start"
                      style={{ animationDelay: "380ms" }}
                    >
                      Get Started
                    </Link>
                  )}
                </>
              ) : (
                <>
                  <h2 className="panel-item mt-10 text-[26px] font-normal text-[var(--olive)]">
                    {user ? "Account & Settings" : "Account"}
                  </h2>
                  {user && (
                    <div className="panel-item mt-5 flex items-center gap-3.5" style={{ animationDelay: "60ms" }}>
                      {user.avatarUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={user.avatarUrl} alt="" className="w-11 h-11 rounded-[2px] object-cover" />
                      ) : (
                        <span className="w-11 h-11 rounded-[2px] bg-[var(--surface-selected)] border border-[var(--line-strong)] font-mono text-sm flex items-center justify-center">
                          {initials}
                        </span>
                      )}
                      <span className="min-w-0">
                        <span className="block text-base truncate">{user.fullName}</span>
                        <span className="block text-xs text-[var(--text-muted)] truncate">{user.email}</span>
                        <span className="block mt-1 text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--olive)]">
                          {user.region || "BD"} · {user.subscriptionTier || "Standard"} · {user.role}
                        </span>
                      </span>
                    </div>
                  )}
                  <nav className="mt-6 pl-[18px]" aria-label="Account options">
                    {accountLinks.map((item, i) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className={`flex items-center justify-between gap-4 py-[15px] text-[17px] panel-item editorial-transition ${
                          pathname === item.href
                            ? "text-[var(--olive)]"
                            : "text-[var(--text)] hover:text-[var(--olive)]"
                        }`}
                        style={{ animationDelay: `${100 + i * 50}ms` }}
                      >
                        {item.label}
                      </Link>
                    ))}
                    {user && (
                      <button
                        type="button"
                        onClick={handleSignOut}
                        disabled={signingOut}
                        aria-busy={signingOut}
                        className="panel-item py-[15px] disabled:opacity-60 text-[17px] text-[var(--risk-high-text)] hover:opacity-80 editorial-transition text-left"
                        style={{ animationDelay: "380ms" }}
                      >
                        {signingOut ? "Signing out..." : "Sign Out"}
                      </button>
                    )}
                  </nav>
                </>
              )}

              {/* Appearance + counsel note pinned to drawer foot */}
              <div className="mt-auto pt-14">
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] mb-3">
                  Appearance
                </p>
                <div className="grid grid-cols-3 border border-[var(--line)]" role="radiogroup" aria-label="Theme preference">
                  {(
                    [
                      { id: "dark", label: "Dark" },
                      { id: "light", label: "Light" },
                      { id: "system", label: "System" },
                    ] as { id: ThemePreference; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={preference === opt.id}
                      onClick={() => setPreference(opt.id)}
                      className={`min-h-[44px] text-[12px] font-mono uppercase tracking-[0.14em] border-r last:border-r-0 border-[var(--line)] editorial-transition ${
                        preference === opt.id
                          ? "bg-[var(--surface-selected)] text-[var(--olive)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <p className="mt-6 text-xs leading-relaxed text-[var(--text-muted)]">
                  Deep legal navy is the default — never pure black. Statutory analyses are
                  informational aids; qualified counsel should review before execution.
                </p>
                <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Bangladesh · United States · European Union
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
