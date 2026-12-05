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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const menuRef = useRef<HTMLDivElement>(null);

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
        if (data?.user) {
          setUser(data.user);
        } else {
          setUser(null);
        }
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
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleSignOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setMenuOpen(false);
    setMobileOpen(false);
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

  const navItems = [
    { href: "/chat", label: "Copilot" },
    { href: "/analyze", label: "Document Analyzer" },
    { href: "/lawyers", label: "Law Firms" },
    { href: "/settings", label: "Settings" },
  ];

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`) || (href === "/analyze" && pathname.startsWith("/analyses"));

  return (
    <header className="sticky top-0 z-40 no-print pt-3 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[90rem] mx-auto glass-vellum rounded-xl px-4 sm:px-5 h-14 flex items-center justify-between editorial-transition">
        <div className="flex items-center gap-8">
          <Link
            href={user && !isAdmin ? "/dashboard" : "/"}
            className="flex items-center gap-3 group"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.jpg"
              alt="Juris AI"
              className="w-8 h-8 rounded-lg object-cover border border-[#E2E8F0] group-hover:border-[#2563EB] editorial-transition"
            />
            <span className="text-lg font-bold tracking-tight text-[#0F172A]">
              Juris AI
            </span>
          </Link>

          {user && !isAdmin && (
            <nav className="hidden md:flex items-center gap-1.5">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3.5 py-2 rounded-lg text-[13px] font-semibold editorial-transition ${
                      active
                        ? "bg-[#2563EB] text-white"
                        : "text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-3">
          {!loading && !user && (
            <Link
              href="/login"
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-[13px] font-semibold tracking-tight editorial-transition"
            >
              Get Started
            </Link>
          )}

          {!loading && user && (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="flex items-center gap-2.5 min-h-[40px] pl-1.5 pr-3 py-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#2563EB]/50 editorial-transition"
                aria-label="Account menu"
              >
                {user.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.avatarUrl}
                    alt={user.fullName}
                    className="w-7 h-7 rounded-md object-cover"
                  />
                ) : (
                  <span className="w-7 h-7 rounded-md bg-[#2563EB] text-white text-xs font-mono font-bold flex items-center justify-center">
                    {initials}
                  </span>
                )}
                <span className="hidden sm:inline text-xs font-semibold text-[#0F172A] max-w-[120px] truncate">
                  {user.fullName}
                </span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-56 glass-vellum rounded-xl py-1.5 z-50">
                  <div className="px-3.5 py-2.5 border-b border-[#E2E8F0]">
                    <p className="text-xs font-semibold text-[#0F172A] truncate">{user.fullName}</p>
                    <p className="text-xs text-[#475569] truncate">{user.email}</p>
                    <span className="inline-block mt-1.5 text-xs font-mono px-2 py-0.5 rounded-md bg-[#E9EFF8] text-[#1E40AF] font-medium">
                      {user.region || "BD"} · {user.subscriptionTier || "Standard"}
                    </span>
                  </div>
                  <Link
                    href="/settings/profile"
                    onClick={() => setMenuOpen(false)}
                    className="block px-3.5 py-2 text-xs text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
                  >
                    Profile &amp; Avatar
                  </Link>
                  <Link
                    href="/settings/subscription"
                    onClick={() => setMenuOpen(false)}
                    className="block px-3.5 py-2 text-xs text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
                  >
                    Subscription
                  </Link>
                  <Link
                    href="/settings"
                    onClick={() => setMenuOpen(false)}
                    className="block px-3.5 py-2 text-xs text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
                  >
                    All Settings
                  </Link>
                  <div className="border-t border-[#E2E8F0] mt-1 pt-1">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="w-full text-left px-3.5 py-2 text-xs text-[#DC2626] hover:bg-[#FEF2F2] font-semibold"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {user && !isAdmin && (
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] editorial-transition"
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          )}
        </div>
      </div>

      {mobileOpen && user && !isAdmin && (
        <div className="md:hidden max-w-[90rem] mx-auto mt-2 glass-vellum rounded-xl p-2 space-y-1.5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-semibold editorial-transition ${
                isActive(item.href)
                  ? "bg-[#2563EB] text-white"
                  : "text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
