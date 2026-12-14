"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

interface LawFirm {
  id: string;
  name: string;
  leadCounsel: string;
  region: "BD" | "US" | "EU";
  city: string;
  specialties: string[];
  experienceYears: number;
  aiRating?: number;
  notableCases: string[];
  recentNews: string;
  contact: {
    phone: string;
    email: string;
    address: string;
  };
}

export default function LawFirmsPage() {
  const router = useRouter();
  const [region, setRegion] = useState<"BD" | "US" | "EU">("BD");
  const [firms, setFirms] = useState<LawFirm[]>([]);
  const [matchedCaseTitle, setMatchedCaseTitle] = useState<string | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [loadingRegion, setLoadingRegion] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPractice, setSelectedPractice] = useState<string>("ALL");
  const [consultationFirm, setConsultationFirm] = useState<{ name: string; region: string } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlRegion = params.get("region");
    const urlFirm = params.get("firm");
    if (urlRegion === "BD" || urlRegion === "US" || urlRegion === "EU") {
      setRegion(urlRegion);
    }
    if (urlFirm) {
      setConsultationFirm({
        name: urlFirm,
        region: urlRegion === "BD" || urlRegion === "US" || urlRegion === "EU" ? urlRegion : "BD",
      });
    }

    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.user) {
          router.replace("/login");
          return;
        }
        if (!urlRegion && data.user.region) {
          setRegion(data.user.region);
        }
        setLoadingAuth(false);
      })
      .catch(() => router.replace("/login"));
  }, [router]);

  useEffect(() => {
    if (loadingAuth) return;
    let active = true;
    setLoadingRegion(true);
    setFirms([]);
    setSelectedPractice("ALL");

    fetch(`/api/law-firms?region=${region}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setFirms(data.lawFirms || []);
        setMatchedCaseTitle(data.matchedCaseTitle || null);
      })
      .finally(() => {
        if (active) setLoadingRegion(false);
      });

    return () => {
      active = false;
    };
  }, [region, loadingAuth]);

  const practiceOptions = useMemo(() => {
    const set = new Set<string>();
    firms.forEach((f) => f.specialties.forEach((s) => set.add(s)));
    return ["ALL", ...Array.from(set)];
  }, [firms]);

  const filteredFirms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return firms.filter((f) => {
      const matchesPractice =
        selectedPractice === "ALL" || f.specialties.includes(selectedPractice);
      const matchesQuery =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.city.toLowerCase().includes(q) ||
        f.leadCounsel.toLowerCase().includes(q) ||
        f.specialties.some((s) => s.toLowerCase().includes(q));
      return matchesPractice && matchesQuery;
    });
  }, [firms, searchQuery, selectedPractice]);

  if (loadingAuth) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
          Loading Counsel Directory...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--line)] pb-6">
        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--olive)]">
            Regional Counsel Directory
          </span>
          <h1 className="text-3xl sm:text-4xl font-light text-[var(--text)]">
            Law Firms &amp; Chambers
          </h1>
          <p className="text-sm text-[var(--text-secondary)] max-w-2xl">
            Regional counsel listings organized by jurisdiction and practice area. Verify bar enrollment and direct contact details before transmitting confidential matter files.
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Filter law firms by region"
          className="flex flex-wrap items-center gap-2"
        >
          <span className="text-xs text-[var(--text-secondary)] mr-1">Region:</span>
          {(["BD", "US", "EU"] as const).map((r) => (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={region === r}
              onClick={() => setRegion(r)}
              className={`min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-[4px] text-xs font-mono font-medium editorial-transition border ${
                region === r
                  ? "bg-[var(--surface-selected)] text-[var(--text)] border-[var(--olive)] font-semibold"
                  : "bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--line)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Consultation Request Context Banner */}
      {consultationFirm && (
        <div
          role="status"
          className="p-4 sm:p-5 rounded-[4px] bg-[var(--surface-raised)] border border-[var(--olive)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-[var(--olive)]">
              Consultation Context Preserved · {consultationFirm.region}
            </p>
            <p className="text-sm text-[var(--text)]">
              Selected chambers: <strong>{consultationFirm.name}</strong>. Please confirm direct contact details with the firm&apos;s official registry before sending confidential documents.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setConsultationFirm(null)}
            className="min-h-[40px] px-3.5 py-2 rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text)] shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {matchedCaseTitle && (
        <div className="glass-vellum p-4 rounded-[4px] flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-[var(--text)]">
            <strong>Matter context:</strong> Showing {region} directory entries relevant to{" "}
            <span className="font-semibold">{matchedCaseTitle}</span>
          </p>
          <span className="text-xs px-2.5 py-0.5 rounded-[4px] bg-[var(--surface)] border border-[var(--line)] text-[var(--olive)]">
            Directory preview
          </span>
        </div>
      )}

      {/* Search and Practice Filter */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-5 space-y-1.5">
          <label htmlFor="firm-search" className="block text-xs font-medium text-[var(--text)]">
            Search firms, counsel, or practice area
          </label>
          <input
            id="firm-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="e.g. Dhaka, Arbitration, Corporate..."
            className="w-full min-h-[44px] px-3.5 py-2 rounded-[4px] border border-[var(--line)] bg-[var(--surface)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--olive)] editorial-transition"
          />
        </div>

        <div className="md:col-span-7 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by practice area">
          {practiceOptions.slice(0, 7).map((practice) => (
            <button
              key={practice}
              type="button"
              aria-pressed={selectedPractice === practice}
              onClick={() => setSelectedPractice(practice)}
              className={`min-h-[38px] px-3 py-1.5 rounded-[4px] text-xs border editorial-transition ${
                selectedPractice === practice
                  ? "bg-[var(--surface-selected)] border-[var(--olive)] text-[var(--text)] font-semibold"
                  : "bg-[var(--surface)] border-[var(--line)] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
              }`}
            >
              {practice === "ALL" ? "All practices" : practice}
            </button>
          ))}
        </div>
      </div>

      {/* Loading skeleton when switching regions so stale firms are never shown */}
      {loadingRegion ? (
        <div className="space-y-4" aria-busy="true" aria-label={`Loading ${region} law firms`}>
          {[1, 2].map((n) => (
            <div
              key={n}
              className="vellum-card rounded-[4px] p-6 sm:p-8 space-y-4 animate-pulse"
            >
              <div className="h-6 w-1/3 rounded bg-[var(--surface-raised)]" />
              <div className="h-4 w-1/4 rounded bg-[var(--surface-raised)]" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3">
                <div className="h-20 rounded bg-[var(--bg)]" />
                <div className="h-20 rounded bg-[var(--bg)]" />
                <div className="h-20 rounded bg-[var(--bg)]" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredFirms.length === 0 ? (
        <div className="vellum-card rounded-[4px] p-8 text-center space-y-2">
          <p className="text-sm font-medium text-[var(--text)]">No matching firms found in {region}</p>
          <p className="text-xs text-[var(--text-secondary)]">
            Try clearing your search query or switching regions.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredFirms.map((firm) => (
            <article key={firm.id} className="vellum-card rounded-[4px] p-6 sm:p-8 space-y-5">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-light text-2xl text-[var(--text)]">{firm.name}</h2>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-[2px] bg-[var(--bg)] border border-[var(--line)] text-[var(--text-secondary)]">
                      {firm.city} · {firm.region}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-[2px] bg-[var(--surface-raised)] border border-[var(--line)] text-[var(--olive)]">
                      Directory listing · Verify directly
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[var(--text-secondary)]">{firm.leadCounsel}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {firm.specialties.map((s) => (
                      <span
                        key={s}
                        className="text-[11px] px-2.5 py-0.5 rounded-[4px] bg-[var(--bg)] border border-[var(--line)] text-[var(--text-secondary)]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shrink-0 flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setConsultationFirm({ name: firm.name, region: firm.region });
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="min-h-[44px] px-5 py-2.5 rounded-[4px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] text-xs font-semibold editorial-transition"
                  >
                    Request consultation
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--olive)] font-semibold">
                    Practice Overview
                  </span>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {firm.recentNews || "Commercial & statutory representation."}
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--olive)] font-semibold">
                    Listed Practice Highlights
                  </span>
                  <ul className="space-y-2 text-[var(--text-secondary)]">
                    {firm.notableCases.map((c, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[var(--olive)] font-bold mt-0.5">·</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 p-4 rounded-[4px] bg-[var(--bg)] border border-[var(--line)]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text)] font-semibold">
                    Listed Chambers Details
                  </span>
                  <div className="space-y-1.5 text-[var(--text)] pt-1">
                    <p>
                      <strong className="text-[var(--text-secondary)] font-normal">Tel:</strong> {firm.contact.phone}
                    </p>
                    <p>
                      <strong className="text-[var(--text-secondary)] font-normal">Email:</strong>{" "}
                      <a href={`mailto:${firm.contact.email}`} className="text-[var(--navy-accent)] hover:underline">
                        {firm.contact.email}
                      </a>
                    </p>
                    <p>
                      <strong className="text-[var(--text-secondary)] font-normal">Address:</strong> {firm.contact.address}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
