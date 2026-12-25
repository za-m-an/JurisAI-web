"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { sanitizeNextPath } from "@/lib/safe-redirect";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = sanitizeNextPath(searchParams.get("next"), "/dashboard");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [needsTotp, setNeedsTotp] = useState(false);
  const [useRecovery, setUseRecovery] = useState(false);
  const [totpCode, setTotpCode] = useState("");
  const [recoveryCode, setRecoveryCode] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.user) {
          router.replace(nextPath);
        }
      })
      .catch(() => {});
  }, [router, nextPath]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const payload: Record<string, string> = { email, password };
      if (needsTotp) {
        if (useRecovery) {
          payload.recoveryCode = recoveryCode.trim();
        } else {
          payload.totpCode = totpCode.trim();
        }
      }

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data.error === "totp_required" || data.totpRequired) {
          setNeedsTotp(true);
          setError("");
          setSubmitting(false);
          return;
        }
        setError(data.message || "Invalid email or password.");
        setSubmitting(false);
        return;
      }

      window.location.href = nextPath;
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
            Sign in to continue to Copilot, Analyzer, Law Firms, and your Chambers dashboard.
          </p>
        </div>

        {searchParams.get("next") && (
          <div className="feature-card !p-5 text-[19px] text-[var(--text-secondary)]" role="status">
            Sign in first, then we will take you straight to the page you opened. You can also <Link href="/#sample" className="underline text-[var(--brass)]">see a sample without logging in</Link>.
          </div>
        )}
        {error && (
          <div className="p-3.5 rounded-[14px] bg-[var(--risk-high-bg)] border border-[var(--risk-high-text)]/30 text-[var(--risk-high-text)] text-xs font-medium">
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
                className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[34px] px-2.5 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text)] rounded-[14px]"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {needsTotp && (
            <div className="p-4 rounded-[14px] border border-[var(--line-strong)] bg-[var(--surface)] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="totp-input"
                  className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--olive)]"
                >
                  {useRecovery ? "Recovery Code" : "Two-Factor Authenticator Code"}
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setUseRecovery((prev) => !prev);
                    setError("");
                  }}
                  className="text-xs text-[var(--text-secondary)] hover:text-[var(--olive)] underline"
                >
                  {useRecovery ? "Use authenticator code" : "Use a recovery code"}
                </button>
              </div>
              {useRecovery ? (
                <input
                  id="totp-input"
                  type="text"
                  required
                  value={recoveryCode}
                  onChange={(e) => setRecoveryCode(e.target.value)}
                  placeholder="XXXXX-XXXXX"
                  className="field-line w-full py-2.5 text-base font-mono text-[var(--text)] placeholder:text-[var(--text-muted)]"
                />
              ) : (
                <input
                  id="totp-input"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  required
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value)}
                  placeholder="6-digit code"
                  className="field-line w-full py-2.5 text-base font-mono text-[var(--text)] placeholder:text-[var(--text-muted)]"
                />
              )}
            </div>
          )}

          <p className="text-right">
            <a
              href="mailto:info@thinkings.tech?subject=Juris%20AI%20password%20reset%20help"
              className="text-xs text-[var(--text-secondary)] hover:text-[var(--olive)] underline editorial-transition"
            >
              Forgot password?
            </a>
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[56px] px-4 rounded-[14px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] disabled:opacity-60 text-[var(--action-text)] text-[12px] font-semibold uppercase tracking-[0.14em] editorial-transition"
          >
            {submitting ? "Signing in..." : needsTotp ? "Verify & Sign in" : "Sign in"}
          </button>
        </form>

        <div className="pt-4 border-t border-[var(--line)] text-center space-y-3">
          <p className="text-xs text-[var(--text-secondary)]">First time visiting Juris AI?</p>
          <Link
            href="/register"
            className="flex items-center justify-center min-h-[44px] w-full py-2.5 px-4 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--text)] editorial-transition"
          >
            Create an Account
          </Link>
          <p className="text-[12px] text-[var(--text-muted)] pt-1 leading-relaxed">
            By signing in you agree to our{" "}
            <Link href="/terms" className="underline hover:text-[var(--text)]">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline hover:text-[var(--text)]">
              Privacy Policy
            </Link>
            , and acknowledge our{" "}
            <Link href="/disclaimer" className="underline hover:text-[var(--text)]">
              Legal Disclaimer
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-[72vh]" />}>
      <LoginFormContent />
    </Suspense>
  );
}
