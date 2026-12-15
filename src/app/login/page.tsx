"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.user) {
          router.replace("/dashboard");
        }
      })
      .catch(() => {});
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Invalid email or password.");
        setSubmitting(false);
        return;
      }

      window.location.href = "/dashboard";
    } catch {
      setError("Unable to reach the authentication service. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-[72vh] flex items-center py-10">
      <div className="w-full max-w-xl mx-auto space-y-10">
        <div className="border-b border-[var(--line)] pb-8">
          <span className="eyebrow">Client Portal</span>
          <h1 className="page-title mt-4 text-[var(--text)]">Welcome back.</h1>
          <p className="mt-4 text-base sm:text-lg font-normal text-[var(--text-secondary)] leading-relaxed">
            Your analyses, Copilot workspace, and regional counsel — on record.
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-[2px] bg-[var(--risk-high-bg)] border border-[var(--risk-high-text)]/30 text-[var(--risk-high-text)] text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="counsel@firm.com"
              className="field-line w-full py-3 text-lg font-normal text-[var(--text)] placeholder:text-[var(--text-muted)]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                className="field-line w-full py-3 pr-16 text-lg font-normal text-[var(--text)] placeholder:text-[var(--text-muted)]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[34px] px-2.5 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text)] rounded-[2px]"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[56px] px-4 rounded-[2px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] disabled:opacity-60 text-[var(--action-text)] text-[12px] font-semibold uppercase tracking-[0.14em] editorial-transition"
          >
            {submitting ? "Signing in…" : "Sign in →"}
          </button>
        </form>

        <div className="pt-4 border-t border-[var(--line)] text-center space-y-3">
          <p className="text-xs text-[var(--text-secondary)]">First time visiting Juris AI?</p>
          <Link
            href="/register"
            className="flex items-center justify-center min-h-[44px] w-full py-2.5 px-4 rounded-[2px] border border-[var(--line)] bg-[var(--bg)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--text)] editorial-transition"
          >
            Create an Account
          </Link>
          <p className="text-[12px] text-[var(--text-muted)] pt-1">
            By signing in you agree to our{" "}
            <Link href="/register" className="underline hover:text-[var(--text)]">
              Terms of Service &amp; Confidentiality Notice
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
