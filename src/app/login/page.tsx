"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
        <div className="space-y-2 border-b border-[#D8D0BF] pb-5">
          <span className="text-xs font-medium text-[#5F6224]">
            Client Portal
          </span>
          <h1 className="text-3xl font-light text-[#101E33]">
            Sign in to Juris AI
          </h1>
          <p className="text-sm text-[#5C5A52]">
            Access your legal analyses, Copilot workspace, and regional counsel.
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-[4px] bg-[#FEF3F2] border border-[#FECACA] text-[#B42318] text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-xs font-medium text-[#101E33]">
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
              className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D8D0BF] bg-[#F6F1E7] text-sm text-[#101E33] placeholder:text-[#5C5A52] focus:outline-none focus:border-[#101E33] focus:bg-[#FFFCF6] editorial-transition"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-xs font-medium text-[#101E33]">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••"
              className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D8D0BF] bg-[#F6F1E7] text-sm text-[#101E33] placeholder:text-[#5C5A52] focus:outline-none focus:border-[#101E33] focus:bg-[#FFFCF6] editorial-transition"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-[4px] bg-[#7A7D2E] hover:bg-[#C94E18] disabled:opacity-60 text-[#0D0E18] text-sm font-semibold editorial-transition"
          >
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="pt-4 border-t border-[#D8D0BF] text-center space-y-3">
          <p className="text-xs text-[#5C5A52]">First time visiting Juris AI?</p>
          <Link
            href="/register"
            className="flex items-center justify-center min-h-[44px] w-full py-2.5 px-4 rounded-[4px] border border-[#D8D0BF] bg-[#F6F1E7] hover:bg-[#FFFCF6] hover:border-[#D8D0BF] text-xs font-medium text-[#101E33] editorial-transition"
          >
            If New User, Go To Registration
          </Link>
        </div>
      </div>
    </div>
  );
}
