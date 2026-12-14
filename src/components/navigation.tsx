"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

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
  const [user, setUser] = useState<UserProfile | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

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
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  return (
    <>
      <header
        className={`sticky top-0 z-40 no-print w-full editorial-transition ${
          scrolled
            ? "bg-[#F6F1E7]/95 backdrop-blur-md border-b border-[#D8D0BF]"
            : "bg-[#F6F1E7]/80 border-b border-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-[clamp(20px,5vw,72px)] h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-10">
            <Link
              href={user && !isAdmin ? "/dashboard" : "/"}
              className="flex items-center gap-3 group"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.jpg"
                alt="Juris AI"
                className="w-8 h-8 rounded-[2px] object-cover border border-[#D8D0BF]"
              />
              <span className="text-lg font-medium tracking-tight text-[#101E33]">
                Juris AI
              </span>
            </Link>

            {/* Visible product navigation on desktop (>= 1024px) */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
              {productLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-1 text-sm editorial-transition ${
                      active
                        ? "text-[#101E33] font-medium after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#7A7D2E]"
                        : "text-[#5C5A52] hover:text-[#101E33]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {user && !isAdmin && (
              <Link
                href="/settings"
                className={`hidden lg:inline-block text-sm editorial-transition ${
                  pathname.startsWith("/settings")
                    ? "text-[#101E33] font-medium underline underline-offset-4 decoration-[#7A7D2E]"
                    : "text-[#5C5A52] hover:text-[#101E33]"
                }`}
              >
                Settings
              </Link>
            )}

            {!loading && !user && (
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-[4px] bg-[#E85D1F] hover:bg-[#C94E18] text-white text-sm font-semibold editorial-transition"
              >
                <span>Get Started</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            )}

            {!loading && user && (
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setMenuOpen((o) => !o)}
                  className="flex items-center gap-2.5 min-h-[44px] pl-1.5 pr-3 py-1 rounded-[4px] border border-[#D8D0BF] bg-[#FFFCF6] hover:border-[#101E33] editorial-transition"
                  aria-label="Account menu"
                  aria-expanded={menuOpen}
                >
                  {user.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.avatarUrl}
                      alt={user.fullName}
                      className="w-7 h-7 rounded-[2px] object-cover"
                    />
                  ) : (
                    <span className="w-7 h-7 rounded-[2px] bg-[#101E33] text-[#F6F1E7] text-xs font-mono font-medium flex items-center justify-center">
                      {initials}
                    </span>
                  )}
                  <span className="hidden sm:inline text-xs font-medium text-[#171713] max-w-[120px] truncate">
                    {user.fullName}
                  </span>
                </button>

                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-60 bg-[#FFFCF6] border border-[#D8D0BF] rounded-[4px] shadow-[0_18px_50px_rgba(16,30,51,0.12)] py-1.5 z-50">
                    <div className="px-4 py-2.5 border-b border-[#D8D0BF]">
                      <p className="text-xs font-medium text-[#101E33] truncate">{user.fullName}</p>
                      <p className="text-xs text-[#5C5A52] truncate">{user.email}</p>
                      <span className="inline-block mt-1.5 text-[11px] font-mono uppercase tracking-[0.12em] px-2 py-0.5 rounded-full border border-[#D8D0BF] bg-[#EFE7D8] text-[#101E33]">
                        {user.region || "BD"} · {user.subscriptionTier || "Standard"}
                      </span>
                    </div>
                    <Link
                      href="/dashboard"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 text-xs text-[#171713] hover:bg-[#EFE7D8]"
                    >
                      Chambers Overview
                    </Link>
                    <Link
                      href="/settings/profile"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 text-xs text-[#171713] hover:bg-[#EFE7D8]"
                    >
                      Profile &amp; Preferences
                    </Link>
                    <Link
                      href="/settings/subscription"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 text-xs text-[#171713] hover:bg-[#EFE7D8]"
                    >
                      Billing &amp; Usage
                    </Link>
                    <Link
                      href="/settings"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 text-xs text-[#171713] hover:bg-[#EFE7D8]"
                    >
                      All Settings
                    </Link>
                    <div className="border-t border-[#D8D0BF] mt-1 pt-1">
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="w-full text-left px-4 py-2 text-xs text-[#B42318] hover:bg-[#FEF3F2] font-medium"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Mobile / Tablet Menu Button (< 1024px) */}
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[4px] border border-[#D8D0BF] text-[#101E33] hover:bg-[#EFE7D8] editorial-transition"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Height Navy Editorial Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div
            className="fixed inset-0 bg-[#101E33]/60 backdrop-blur-sm"
            onClick={() => {
              setDrawerOpen(false);
              menuBtnRef.current?.focus();
            }}
          />
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[#101E33] text-[#F6F1E7] border-l border-[#1B2F4D] flex flex-col justify-between p-6 overflow-y-auto">
            <div className="space-y-8">
              <div className="flex items-center justify-between pb-4 border-b border-[#F6F1E7]/15">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A6A84F]">
                  Juris AI Navigation
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    menuBtnRef.current?.focus();
                  }}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[4px] border border-[#F6F1E7]/20 text-[#F6F1E7] hover:bg-[#1B2F4D]"
                  aria-label="Close navigation menu"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="divide-y divide-[#F6F1E7]/15">
                {productLinks.map((item, idx) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between py-4 text-2xl font-light text-[#F6F1E7] hover:text-[#A6A84F] editorial-transition"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#A6A84F]">0{idx + 1}</span>
                  </Link>
                ))}
                {user && !isAdmin && (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between py-4 text-xl font-light text-[#F6F1E7]/85 hover:text-[#F6F1E7]"
                    >
                      <span>Chambers Overview</span>
                    </Link>
                    <Link
                      href="/settings"
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between py-4 text-xl font-light text-[#F6F1E7]/85 hover:text-[#F6F1E7]"
                    >
                      <span>Settings</span>
                    </Link>
                  </>
                )}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#F6F1E7]/15 space-y-4">
              {!user ? (
                <Link
                  href="/login"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-center gap-2 min-h-[48px] w-full rounded-[4px] bg-[#E85D1F] hover:bg-[#C94E18] text-white text-sm font-semibold"
                >
                  Get Started
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex items-center justify-center min-h-[48px] w-full rounded-[4px] border border-[#F6F1E7]/25 text-[#F6F1E7] text-sm font-medium hover:bg-[#1B2F4D]"
                >
                  Sign Out
                </button>
              )}
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F6F1E7]/50">
                Bangladesh · United States · European Union
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
