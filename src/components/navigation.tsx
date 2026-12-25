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
 * a tall quiet header on the page canvas, two-line wordmark left,
 * theme pill + MENU (two olive strokes, no box) right, opening a
 * delta green right drawer (~38% desktop) with one calm column of links,
 * olive hover, and an in-place second level for account options.
 * Dark surfaces are deep legal navy, never pure black/charcoal.
 */
export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const { preference, resolved, setPreference, toggleThemeAt } = useTheme();
  const [language, setLanguage] = useState<"en" | "bn">("en");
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
    try { const saved = window.localStorage.getItem("juris-lang"); if (saved === "bn" || saved === "en") setLanguage(saved); } catch {}
  }, []);
  useEffect(() => { if (user?.language) setLanguage(user.language); }, [user?.language]);
  async function changeLanguage(next: "en" | "bn") {
    setLanguage(next);
    document.documentElement.lang = next === "bn" ? "bn" : "en";
    try { window.localStorage.setItem("juris-lang", next); } catch {}
    if (user) { try { await fetch("/api/account", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ language: next }) }); } catch {} }
  }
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
    { href: "/chat", label: "Copilot" },
    { href: "/analyze", label: "Analyzer" },
    { href: "/lawyers", label: "Law Firms" },
    { href: "/dashboard", label: "Chambers" },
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
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-[clamp(40px,6.5vw,96px)] min-h-[88px] lg:min-h-[104px] py-3 flex items-center justify-between gap-6">
          <Link
            href={user && !isAdmin ? "/dashboard" : "/"}
            className="flex items-center gap-3.5 shrink-0"
            aria-label="Juris AI home"
          >
            <Wordmark />
          </Link>

          <nav className="hidden xl:flex items-center gap-3" aria-label="Primary">
            <Link href="/chat" aria-current={isActive("/chat") ? "page" : undefined} className="cta-primary !min-h-[60px] !px-6 !text-[19px]">Copilot</Link>
            <Link href="/analyze" aria-current={isActive("/analyze") ? "page" : undefined} className="cta-primary !min-h-[60px] !px-6 !text-[19px]">Analyzer</Link>
            <Link href="/lawyers" aria-current={isActive("/lawyers") ? "page" : undefined} className="inline-flex min-h-[52px] items-center px-3 text-[19px] font-medium text-[var(--text)] hover:text-[var(--brass)]">Law Firms</Link>
            <Link href="/dashboard" aria-current={isActive("/dashboard") ? "page" : undefined} className="inline-flex min-h-[52px] items-center px-3 text-[19px] font-medium text-[var(--text)] hover:text-[var(--brass)]">Chambers</Link>
          </nav>

          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <div className="hidden md:flex items-center rounded-full border border-[var(--line-strong)] p-1" role="group" aria-label="Language">
              <button type="button" onClick={() => changeLanguage("en")} aria-pressed={language === "en"} className={`min-h-[52px] rounded-full px-4 text-[18px] font-semibold ${language === "en" ? "bg-[var(--brass)] text-[var(--brass-text)]" : "text-[var(--text)]"}`}>English</button>
              <button type="button" onClick={() => changeLanguage("bn")} aria-pressed={language === "bn"} className={`min-h-[52px] rounded-full px-4 text-[18px] font-semibold ${language === "bn" ? "bg-[var(--brass)] text-[var(--brass-text)]" : "text-[var(--text)]"}`}>বাংলা</button>
            </div>
            <button type="button" onClick={(e) => toggleThemeAt(e.clientX, e.clientY)} className="flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 border-[var(--brass)] text-[22px] text-[var(--brass)]" aria-label={`Switch to ${resolved === "dark" ? "light" : "dark"} theme`} aria-pressed={resolved === "dark"}>{resolved === "dark" ? "☀" : "☾"}</button>
            {!loading && !user && (
              <Link href="/register" className="cta-primary !min-h-[56px] !px-5 !text-[18px] !hidden md:!inline-flex">Get started</Link>
            )}
            {loading && (
              <span className="hidden md:block w-24 h-5 rounded-full bg-[var(--surface-selected)] animate-pulse" aria-hidden="true" />
            )}
            {!loading && !user && (
              <Link
                href="/login"
                className="inline-flex min-h-[52px] items-center px-2 text-[19px] font-medium text-[var(--text)] hover:text-[var(--brass)]"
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
              className="flex xl:hidden items-center gap-3 min-h-[52px] px-2 editorial-transition"
              aria-label="Open menu"
              aria-expanded={panelOpen}
              aria-haspopup="dialog"
            >
              <span className="text-[19px] font-medium text-[var(--text)]">Menu</span>
              <span className="flex flex-col gap-[6px]" aria-hidden="true">
                <span className="block w-6 h-[2px] bg-[var(--olive)]" />
                <span className="block w-4 h-[2px] bg-[var(--olive)]" />
              </span>
            </button>
          </div>
        </div>
        <nav className="xl:hidden flex gap-2 overflow-x-auto px-4 pb-3" aria-label="Primary mobile">
          <Link href="/chat" className="cta-primary !min-h-[56px] !px-5 !text-[18px] shrink-0">Copilot</Link>
          <Link href="/analyze" className="cta-primary !min-h-[56px] !px-5 !text-[18px] shrink-0">Analyzer</Link>
          <Link href="/lawyers" className="cta-secondary !min-h-[56px] !px-5 !text-[18px] shrink-0">Law Firms</Link>
          <Link href="/dashboard" className="cta-secondary !min-h-[56px] !px-5 !text-[18px] shrink-0">Chambers</Link>
          <button type="button" onClick={() => changeLanguage(language === "en" ? "bn" : "en")} className="cta-secondary !min-h-[56px] !px-5 !text-[18px] shrink-0" aria-label="Toggle Bangla and English">{language === "en" ? "বাংলা" : "English"}</button>
        </nav>
      </header>

      {/* Right drawer, options panel */}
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
                  Delta green is the default, never pure black. Statutory analyses are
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
