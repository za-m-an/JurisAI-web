"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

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

  if (pathname.startsWith("/console")) {
    return null;
  }

  return (
    <footer className="bg-[var(--bg-deep)] text-[var(--text)] border-t border-[var(--line)] no-print">
      <div className="max-w-[1440px] mx-auto px-[clamp(20px,5vw,72px)] py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--line)]">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.jpg"
                alt="Juris AI"
                className="w-8 h-8 rounded-[2px] object-cover border border-[var(--line-strong)]"
              />
              <span className="text-lg font-medium tracking-tight text-[var(--text)]">
                Juris AI
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
              Statutory Counsel &amp; Legal Advisory. Cross-border contract intelligence structured around statutory codes and formal legal memoranda.
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--olive)] pt-1">
              Bangladesh · United States · European Union
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)] font-medium">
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
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)] font-medium">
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
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)] font-medium">
              Counsel Notice
            </h2>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Submitted agreements remain within your private workspace session. Statutory analyses and memoranda are informational aids and should be reviewed by qualified legal counsel before execution.
            </p>
          </div>
        </div>

        <div aria-hidden="true" className="chapter-outline text-[clamp(56px,11vw,150px)] font-light uppercase leading-none pt-10 select-none">
          Juris AI
        </div>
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
