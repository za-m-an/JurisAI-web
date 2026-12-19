"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Wordmark from "@/components/wordmark";

export default function SiteFooter() {
  const pathname = usePathname();
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    if (pathname.startsWith("/console")) return;
    let active = true;
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active) setSignedIn(Boolean(data?.user));
      })
      .catch(() => {
        if (active) setSignedIn(false);
      });
    return () => {
      active = false;
    };
  }, [pathname]);

  const isAppScreen = ["/console", "/chat", "/dashboard", "/analyze", "/lawyers", "/settings", "/analyses"].some(
    (prefix) => pathname.startsWith(prefix)
  );
  if (isAppScreen) {
    return null;
  }

  return (
    <footer className="bg-[var(--bg-deep)] text-[var(--text)] border-t border-[var(--line)] no-print">
      <div className="max-w-[1440px] mx-auto px-[clamp(20px,5vw,72px)] py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--line)]">
          <div className="md:col-span-5 space-y-4">
            <Wordmark />
            <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
              Legal Information &amp; Contract Analysis Assistance. Cross-border contract review structured around statutory codes and formal memoranda.
            </p>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--olive)] pt-1">
              Bangladesh · United States · European Union
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] font-medium">
              Product
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/analyze" className="text-[var(--text-secondary)] hover:text-[var(--text)] hover:underline underline-offset-4">
                  Document Analyzer
                </Link>
              </li>
              <li>
                <Link href="/chat" className="text-[var(--text-secondary)] hover:text-[var(--text)] hover:underline underline-offset-4">
                  Legal Copilot
                </Link>
              </li>
              <li>
                <Link href="/lawyers" className="text-[var(--text-secondary)] hover:text-[var(--text)] hover:underline underline-offset-4">
                  Law Firms
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] font-medium">
              Account
            </h2>
            <ul className="space-y-2.5 text-sm">
              {signedIn === false && (
                <>
                  <li>
                    <Link href="/login" className="text-[var(--text-secondary)] hover:text-[var(--text)] hover:underline underline-offset-4">
                      Sign In
                    </Link>
                  </li>
                  <li>
                    <Link href="/register" className="text-[var(--text-secondary)] hover:text-[var(--text)] hover:underline underline-offset-4">
                      Create Account
                    </Link>
                  </li>
                </>
              )}
              {signedIn === true && (
                <li>
                  <Link href="/dashboard" className="text-[var(--text-secondary)] hover:text-[var(--text)] hover:underline underline-offset-4">
                    Chambers Overview
                  </Link>
                </li>
              )}
              <li>
                <Link href="/settings" className="text-[var(--text-secondary)] hover:text-[var(--text)] hover:underline underline-offset-4">
                  Settings
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] font-medium">
              Legal &amp; Notice
            </h2>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Juris AI is not a law firm and does not provide legal advice. Outputs are automated legal information and contract analysis assistance for review by qualified legal counsel before execution.
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs pt-1">
              <li>
                <Link href="/privacy" className="text-[var(--text-secondary)] hover:text-[var(--olive)] hover:underline underline-offset-4">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[var(--text-secondary)] hover:text-[var(--olive)] hover:underline underline-offset-4">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-[var(--text-secondary)] hover:text-[var(--olive)] hover:underline underline-offset-4">
                  Legal Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div aria-hidden="true" className="pt-10 text-[clamp(40px,6vw,72px)] font-normal uppercase leading-none text-[var(--text)]">Juris <span className="text-[var(--olive)]">AI</span></div>
        <div className="pt-6 mt-2 border-t border-[var(--line)] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[var(--text-muted)]">
          <span>© {new Date().getFullYear()} Juris AI. All rights reserved.</span>
          <span className="font-mono text-xs tracking-[0.12em]">
            STATUTORY &amp; PRECEDENT GROUNDED
          </span>
        </div>
      </div>
    </footer>
  );
}
