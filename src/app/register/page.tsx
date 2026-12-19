"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [accountType, setAccountType] = useState<"common" | "business">("common");
  const [organisation, setOrganisation] = useState("");
  const [region, setRegion] = useState<"BD" | "US" | "EU">("BD");

  const [showTosModal, setShowTosModal] = useState(false);
  const [tosChecked, setTosChecked] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Only available to non-logged-in users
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

  function handlePreSubmit(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setError("");

    if (!fullName.trim() || fullName.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 10 || !/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
      setError("Password must be at least 10 characters and include both a letter and a digit.");
      return;
    }
    if (accountType === "business" && !organisation.trim()) {
      setError("Organisation name is required for business accounts.");
      return;
    }

    setShowTosModal(true);
  }

  async function handleConfirmRegistration() {
    if (!tosChecked) return;
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          password,
          accountType,
          organisation: accountType === "business" ? organisation : null,
          region,
          tosAccepted: true,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Registration failed. Please check your details.");
        setShowTosModal(false);
        setSubmitting(false);
        return;
      }

      window.location.href = "/dashboard";
    } catch {
      setError("Unable to complete registration. Please try again.");
      setShowTosModal(false);
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-6 sm:py-8">
      <div className="w-full max-w-lg glass-vellum rounded-[2px] p-6 sm:p-10 space-y-6">
        <div className="space-y-2 border-b border-[var(--line)] pb-5">
          <span className="text-xs font-medium text-[var(--olive)]">
            New account registration
          </span>
          <h1 className="text-3xl font-semibold text-[var(--text)]">
            Create your workspace
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Configure your primary jurisdiction and begin reviewing legal agreements.
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-[2px] bg-[var(--risk-high-bg)] border border-[var(--risk-high-text)]/30 text-[var(--risk-high-text)] text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handlePreSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="fullName" className="block text-xs font-medium text-[var(--text)]">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Tariqul Hasan"
                className="w-full px-3.5 py-2.5 rounded-[2px] border border-[var(--line)] bg-[var(--bg)] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--olive)] focus:bg-[var(--surface)] editorial-transition"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="region" className="block text-xs font-medium text-[var(--text)]">
                Primary Region / Law
              </label>
              <select
                id="region"
                value={region}
                onChange={(e) => setRegion(e.target.value as "BD" | "US" | "EU")}
                className="w-full px-3.5 py-2.5 rounded-[2px] border border-[var(--line)] bg-[var(--bg)] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--olive)] focus:bg-[var(--surface)] editorial-transition"
              >
                <option value="BD">Bangladesh (BD)</option>
                <option value="US">United States (US)</option>
                <option value="EU">European Union (EU)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-xs font-medium text-[var(--text)]">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full px-3.5 py-2.5 rounded-[2px] border border-[var(--line)] bg-[var(--bg)] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--olive)] focus:bg-[var(--surface)] editorial-transition"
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
                autoComplete="new-password"
                aria-describedby="password-requirements"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 10 characters, with letter & digit"
                className="w-full px-3.5 py-2.5 pr-16 rounded-[2px] border border-[var(--line)] bg-[var(--bg)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--olive)] focus:bg-[var(--surface)] editorial-transition"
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
            <p id="password-requirements" className="text-[12px] text-[var(--text-muted)]">
              Must be at least 10 characters and include at least one letter and one number.
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-[var(--text)]">
              Account Tier
            </span>
            <div className="grid grid-cols-2 gap-3" role="group" aria-label="Account tier">
              <button
                type="button"
                aria-pressed={accountType === "common"}
                onClick={() => setAccountType("common")}
                className={`p-3 rounded-[2px] border text-left editorial-transition ${
                  accountType === "common"
                    ? "border-[var(--olive)] bg-[var(--surface-selected)] text-[var(--text)]"
                    : "border-[var(--line)] bg-[var(--bg)] text-[var(--text-secondary)]"
                }`}
              >
                <div className="text-xs font-semibold">Individual</div>
                <div className="text-[12px] opacity-80">Personal legal matters</div>
              </button>
              <button
                type="button"
                aria-pressed={accountType === "business"}
                onClick={() => setAccountType("business")}
                className={`p-3 rounded-[2px] border text-left editorial-transition ${
                  accountType === "business"
                    ? "border-[var(--olive)] bg-[var(--surface-selected)] text-[var(--text)]"
                    : "border-[var(--line)] bg-[var(--bg)] text-[var(--text-secondary)]"
                }`}
              >
                <div className="text-xs font-semibold">Business / Enterprise</div>
                <div className="text-[12px] opacity-80">Corporate agreements</div>
              </button>
            </div>
          </div>

          {accountType === "business" && (
            <div className="space-y-1.5">
              <label htmlFor="organisation" className="block text-xs font-medium text-[var(--text)]">
                Organisation Name
              </label>
              <input
                id="organisation"
                type="text"
                required
                value={organisation}
                onChange={(e) => setOrganisation(e.target.value)}
                placeholder="Bengal Industrial Distributors Ltd."
                className="w-full px-3.5 py-2.5 rounded-[2px] border border-[var(--line)] bg-[var(--bg)] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--olive)] focus:bg-[var(--surface)] editorial-transition"
              />
            </div>
          )}

          <button
            type="button"
            onClick={() => handlePreSubmit()}
            className="w-full py-2.5 px-4 rounded-[2px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] font-semibold text-sm font-medium editorial-transition shadow-sm"
          >
            Register
          </button>

          <p className="text-xs text-[var(--text-muted)] leading-relaxed text-center">
            By creating an account, you agree to our{" "}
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
            </Link>{" "}
            (Juris AI is not a law firm and does not provide legal advice).
          </p>
        </form>

        <div className="pt-4 border-t border-[var(--line)] text-center">
          <Link
            href="/login"
            className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)] editorial-transition"
          >
            Already have an account? Return to Sign In
          </Link>
        </div>
      </div>

      {/* Terms of Service Acceptance Modal (Frosted Vellum Glass) */}
      {showTosModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--bg-deep)]/35 backdrop-blur-sm">
          <div className="w-full max-w-lg glass-vellum rounded p-6 sm:p-8 space-y-5">
            <div className="border-b border-[var(--line)] pb-4">
              <span className="text-[12px] font-mono uppercase tracking-widest text-[var(--olive)]">
                Mandatory Agreement
              </span>
              <h2 className="text-2xl font-normal text-[var(--text)] mt-1">
                Terms of Service &amp; Data Handling
              </h2>
            </div>

            <div className="max-h-60 overflow-y-auto pr-2 space-y-3 text-xs text-[var(--text-secondary)] leading-relaxed">
              <p>
                <strong className="text-[var(--text)]">1. Document &amp; Case Confidentiality:</strong>{" "}
                Uploaded contracts and legal documents are processed transiently solely to generate
                your legal memorandum and risk evaluation. Original document files are never retained
                permanently on our storage servers.
              </p>
              <p>
                <strong className="text-[var(--text)]">2. Stored Account Records:</strong>{" "}
                We store your account profile (name, email, region, organisation, and avatar),
                subscription tier, generated legal analysis reference IDs, brief executive summaries,
                and your Copilot consultation history so you can revisit ongoing cases at any time.
              </p>
              <p>
                <strong className="text-[var(--text)]">3. Informational Assistance Only:</strong>{" "}
                Juris AI provides AI-assisted legal information and contract analysis assistance
                grounded in statutory references for your selected jurisdiction. It is not a law
                firm and does not provide legal advice. Where formal representation is required, you
                may consult regional law firms through our directory.
              </p>
              <p>
                <strong className="text-[var(--text)]">4. User Sovereignty:</strong>{" "}
                You may update your profile, switch regions, or permanently erase your account and
                all associated case records at any time from your Settings portal.
              </p>
            </div>

            <label className="flex items-start gap-3 p-3.5 rounded border border-[var(--line)] bg-[var(--surface)] cursor-pointer">
              <input
                type="checkbox"
                checked={tosChecked}
                onChange={(e) => setTosChecked(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[var(--line)] text-[var(--text)] focus:ring-[var(--olive)]"
              />
              <span className="text-xs text-[var(--text)] leading-snug">
                I have read and agree to the Juris AI{" "}
                <Link href="/terms" className="underline hover:text-[var(--olive)]">
                  Terms of Service
                </Link>
                ,{" "}
                <Link href="/privacy" className="underline hover:text-[var(--olive)]">
                  Privacy Policy
                </Link>
                , and{" "}
                <Link href="/disclaimer" className="underline hover:text-[var(--olive)]">
                  Legal Disclaimer
                </Link>
                .
              </span>
            </label>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowTosModal(false)}
                disabled={submitting}
                className="px-4 py-2 rounded-[2px] border border-[var(--line)] bg-[var(--surface)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!tosChecked || submitting}
                onClick={handleConfirmRegistration}
                className="min-h-[44px] px-5 py-2 rounded-[2px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] disabled:opacity-50 text-[var(--action-text)] text-xs font-semibold editorial-transition"
              >
                {submitting ? "Creating Account..." : "Agree & Continue"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
