"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LanguageSettingsPage() {
  const router = useRouter();
  const [language, setLanguage] = useState<"en" | "bn">("en");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.user) {
          router.replace("/login");
          return;
        }
        setLanguage(data.user.language === "bn" ? "bn" : "en");
        setLoading(false);
      })
      .catch(() => router.replace("/login"));
  }, [router]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const res = await fetch("/api/account", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language }),
    });
    if (res.ok) {
      setMessage("Language preference saved.");
      router.refresh();
    }
    setSaving(false);
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-xs font-mono text-[var(--text-secondary)]">
        Loading Language Settings...
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-10">
      <div className="border-b border-[var(--line)] pb-4">
        <Link href="/settings" className="text-xs text-[var(--text)] hover:underline">
          &larr; Back to Settings
        </Link>
        <h1 className="display text-[clamp(32px,4vw,52px)] text-[var(--text)] mt-2">
          Language &amp; Localization
        </h1>
      </div>

      <form onSubmit={handleSave} className="vellum-card p-6 sm:p-8 space-y-6">
        {message && (
          <div className="p-3 rounded-[2px] bg-[var(--verified-bg)] border border-[var(--verified-text)]/30 text-[var(--verified-text)] text-xs font-medium">
            {message}
          </div>
        )}

        <div className="space-y-3">
          <label className="block text-xs font-medium text-[var(--text)]">
            Application &amp; Counsel Language
          </label>
          <div role="radiogroup" aria-label="Application language" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { code: "en" as const, name: "English", sub: "Standard International & Statutory English" },
              { code: "bn" as const, name: "বাংলা (Bengali)", sub: "Bangladesh Statutory & Chambers Support" },
            ].map((lang) => (
              <button
                key={lang.code}
                type="button"
                role="radio"
                aria-checked={language === lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`p-4 rounded border text-left editorial-transition ${
                  language === lang.code
                    ? "border-[var(--olive)] bg-[var(--surface-selected)] ring-1 ring-[var(--olive)]"
                    : "border-[var(--line)] bg-[var(--bg)]"
                }`}
              >
                <div className="text-sm font-semibold text-[var(--text)]">{lang.name}</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5">{lang.sub}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-[2px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] font-semibold text-xs font-medium editorial-transition"
          >
            {saving ? "Saving..." : "Save Language"}
          </button>
        </div>
      </form>
    </div>
  );
}
