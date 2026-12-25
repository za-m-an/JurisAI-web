"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function NotFound() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    document.title = "Page Not Found | Juris AI";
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
  }, []);

  return (
    <div className="max-w-lg mx-auto my-16 bg-[var(--surface)] border border-[var(--line)] rounded-[14px] p-8 shadow-subtle text-center space-y-4">
      <div className="text-5xl font-light text-[var(--olive)]">404</div>
      <h1 className="text-xl font-normal text-[var(--text)]">Document or Page Not Found</h1>
      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
        The legal analysis report, conversation thread, or platform resource you requested does not exist or is unavailable.
      </p>
      <div className="pt-4 flex flex-wrap justify-center gap-3">
        {signedIn === null ? (
          <span aria-hidden="true" className="min-h-[44px] w-48 rounded-[14px] bg-[var(--surface-hover)] animate-pulse" />
        ) : signedIn ? (
          <>
            <Link
              href="/dashboard"
              className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-[14px] bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] text-xs font-semibold"
            >
              Return to Chambers Overview
            </Link>
            <Link
              href="/analyze"
              className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-[14px] border border-[var(--line-strong)] bg-[var(--bg)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--text)]"
            >
              Document Analyzer
            </Link>
          </>
        ) : (
          <>
            <Link
              href="/"
              className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-[14px] bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] text-xs font-semibold"
            >
              Return Home
            </Link>
            <Link
              href="/login"
              className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-[14px] border border-[var(--line-strong)] bg-[var(--bg)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--text)]"
            >
              Sign In
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
