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
    <div className="min-h-[72vh] flex items-center justify-center py-6 sm:py-8">
      <div className="w-full max-w-md glass-vellum rounded-[4px] p-6 sm:p-10 space-y-6">
        <div className="space-y-2 border-b border-[var(--line)] pb-5">
          <span className="text-xs font-medium text-[var(--olive)]">
            Client Portal
          </span>
          <h1 className="text-3xl font-light text-[var(--text)]">
            Sign in to Juris AI
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Access your legal analyses, Copilot workspace, and regional counsel.
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-[4px] bg-[var(--risk-high-bg)] border border-[var(--risk-high-text)]/30 text-[var(--risk-high-text)] text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-xs font-medium text-[var(--text)]">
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
              className="w-full px-3.5 py-2.5 rounded-[4px] border border-[var(--line)] bg-[var(--bg)] text-sm text-[var(--text)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--olive)] focus:bg-[var(--surface)] editorial-transition"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-xs font-medium text-[var(--text)]">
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
                className="w-full px-3.5 py-2.5 pr-16 rounded-[4px] border border-[var(--line)] bg-[var(--bg)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--olive)] focus:bg-[var(--surface)] editorial-transition"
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
            className="w-full min-h-[44px] py-2.5 px-4 rounded-[4px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] disabled:opacity-60 text-[var(--action-text)] text-sm font-semibold editorial-transition"
          >
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="pt-4 border-t border-[var(--line)] text-center space-y-3">
          <p className="text-xs text-[var(--text-secondary)]">First time visiting Juris AI?</p>
          <Link
            href="/register"
            className="flex items-center justify-center min-h-[44px] w-full py-2.5 px-4 rounded-[4px] border border-[var(--line)] bg-[var(--bg)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--text)] editorial-transition"
          >
            Create an Account
          </Link>
          <p className="text-[11px] text-[var(--text-muted)] pt-1">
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
