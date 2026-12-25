"use client";

import React, { useEffect, useState } from "react";
import LoadingScreen from "@/components/loading-screen";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProfileSettingsPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [region, setRegion] = useState<"BD" | "US" | "EU">("BD");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.user) {
          router.replace("/login");
          return;
        }
        setFullName(data.user.fullName || "");
        setOrganisation(data.user.organisation || "");
        setRegion(data.user.region || "BD");
        setAvatarUrl(data.user.avatarUrl || null);
        setLoading(false);
      })
      .catch(() => router.replace("/login"));
  }, [router]);

  function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setError("Profile image must be PNG, JPEG, or WebP. SVG is not permitted.");
      return;
    }
    if (file.size > 1_048_576) {
      setError("Profile image must be 1 MB or smaller.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarUrl(reader.result);
        setError("");
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const res = await fetch("/api/account", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          organisation: organisation.trim() || null,
          region,
          avatarUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Failed to update profile.");
      } else {
        setMessage("Profile and avatar updated.");
        router.refresh();
      }
    } catch {
      setError("Unable to save profile changes.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <LoadingScreen label="Preparing your profile" />;

  const initials = fullName
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "U";

  return (
    <div className="max-w-3xl mx-auto pb-12">
      <div className="border-b border-[var(--line)] pb-8">
        <div>
          <Link href="/settings" className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--olive)] editorial-transition">
            ← Settings
          </Link>
          <h1 className="page-title text-[var(--text)] mt-4">
            Profile &amp; Avatar
          </h1>
        </div>
      </div>

      <form onSubmit={handleSave} className="pt-10 space-y-10">
        {message && (
          <div className="p-3 rounded-[14px] bg-[var(--verified-bg)] border border-[var(--verified-text)]/30 text-[var(--verified-text)] text-xs font-medium">
            {message}
          </div>
        )}
        {error && (
          <div className="p-3 rounded-[14px] bg-[var(--risk-high-bg)] border border-[var(--risk-high-text)]/30 text-[var(--risk-high-text)] text-xs font-medium">
            {error}
          </div>
        )}

        {/* Avatar Upload */}
        <div className="flex items-center gap-5 pb-5 border-b border-[var(--line)]">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt="Profile Avatar"
              className="w-20 h-20 rounded-[14px] object-cover border border-[var(--line-strong)]"
            />
          ) : (
            <div className="w-20 h-20 rounded-[14px] bg-[var(--surface-selected)] text-[var(--olive)] border border-[var(--olive)] text-2xl font-normal flex items-center justify-center">
              {initials}
            </div>
          )}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <label className="inline-flex items-center min-h-[44px] px-5 rounded-[14px] border border-[var(--line-strong)] hover:border-[var(--olive)] text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--text)] cursor-pointer editorial-transition">
                Upload Image
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </label>
              {avatarUrl && (
                <button
                  type="button"
                  onClick={() => setAvatarUrl(null)}
                  className="text-xs text-[var(--risk-high-text)] hover:underline"
                >
                  Remove
                </button>
              )}
            </div>
            <p className="text-[12px] text-[var(--text-secondary)]">PNG, JPG, or WebP up to 1 MB.</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">Full Name</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="field-line w-full py-3 text-lg font-normal text-[var(--text)] placeholder:text-[var(--text-muted)]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">Organisation</label>
            <input
              type="text"
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              placeholder="Optional company or chambers name"
              className="field-line w-full py-3 text-lg font-normal text-[var(--text)] placeholder:text-[var(--text-muted)]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">Primary Region / Jurisdiction</label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value as "BD" | "US" | "EU")}
              className="field-line w-full py-3 text-lg font-normal text-[var(--text)] placeholder:text-[var(--text-muted)]"
            >
              <option value="BD">Bangladesh (BD)</option>
              <option value="US">United States (US)</option>
              <option value="EU">European Union (EU)</option>
            </select>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="min-h-[52px] px-8 rounded-[14px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] text-[12px] font-semibold uppercase tracking-[0.14em] editorial-transition disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save profile"}
          </button>
        </div>
      </form>
    </div>
  );
}
