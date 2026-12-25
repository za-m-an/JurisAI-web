"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import LoadingScreen from "@/components/loading-screen";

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
  const [visibleCount, setVisibleCount] = useState<number>(20);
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

  useEffect(() => {
    setVisibleCount(20);
  }, [region, searchQuery, selectedPractice]);

  if (loadingAuth) return <LoadingScreen label="Preparing counsel directory" />;

  return (
    <div className="pb-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[var(--line)]">
        <div>
          <span className="eyebrow">Regional Counsel</span>
          <h1 className="page-title mt-4 text-[var(--text)]">Law firms<br />&amp; chambers.</h1>
          <p className="mt-5 text-base sm:text-lg font-normal text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Counsel listings by jurisdiction and practice. Verify bar enrollment
            and contact details directly before sending confidential matter files.
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Filter law firms by region"
          className="flex items-end gap-8 pb-2"
        >
          {(["BD", "US", "EU"] as const).map((r) => (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={region === r}
              onClick={() => setRegion(r)}
              className={`min-h-[44px] pb-2 text-[22px] font-normal tracking-[0.08em] border-b-2 editorial-transition ${
                region === r
                  ? "text-[var(--olive)] border-[var(--olive)]"
                  : "text-[var(--text-muted)] border-transparent hover:text-[var(--text)]"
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
          className="p-4 sm:p-5 rounded-[14px] bg-[var(--surface-raised)] border border-[var(--olive)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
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
            className="min-h-[40px] px-3.5 py-2 rounded-[14px] border border-[var(--line-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text)] shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {matchedCaseTitle && (
        <div className="glass-vellum p-4 rounded-[14px] flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-[var(--text)]">
            <strong>Matter context:</strong> Showing {region} directory entries relevant to{" "}
            <span className="font-semibold">{matchedCaseTitle}</span>
          </p>
          <span className="text-xs px-2.5 py-0.5 rounded-[14px] bg-[var(--surface)] border border-[var(--line)] text-[var(--olive)]">
            Directory preview
          </span>
        </div>
      )}

      {/* Search and Practice Filter */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-10">
        <div className="md:col-span-5 space-y-1.5">
          <label htmlFor="firm-search" className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Search firms, counsel, practice
          </label>
          <input
            id="firm-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="e.g. Dhaka, Arbitration, Corporate..."
            className="field-line w-full min-h-[52px] py-2 text-lg font-normal text-[var(--text)] placeholder:text-[var(--text-muted)]"
          />
        </div>

        <div className="md:col-span-7 flex flex-wrap items-center gap-x-6 gap-y-1" role="group" aria-label="Filter by practice area">
          {practiceOptions.slice(0, 7).map((practice) => (
            <button
              key={practice}
              type="button"
              aria-pressed={selectedPractice === practice}
              onClick={() => setSelectedPractice(practice)}
              className={`min-h-[44px] px-1 py-2 text-sm border-b editorial-transition ${
                selectedPractice === practice
                  ? "text-[var(--olive)] border-[var(--olive)] font-medium"
                  : "text-[var(--text-secondary)] border-transparent hover:text-[var(--text)]"
              }`}
            >
              {practice === "ALL" ? "All practices" : practice}
            </button>
          ))}
        </div>
      </div>

      {/* Loading skeleton when switching regions so stale firms are never shown */}
      {loadingRegion ? (
        <div className="pt-6" aria-busy="true" aria-label={`Loading ${region} law firms`}>
          {[1, 2].map((n) => (
            <div
              key={n}
              className="py-10 border-b border-[var(--line)] space-y-4 animate-pulse"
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
        <div className="mt-10 border-t border-[var(--line)] py-12 space-y-2">
          <p className="text-2xl font-normal text-[var(--text)]">No matching firms in {region}.</p>
          <p className="text-xs text-[var(--text-secondary)]">
            Try clearing your search query or switching regions.
          </p>
        </div>
      ) : (
        <div className="pt-4">
          <div className="py-3 border-b border-[var(--line)] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--text-muted)]">
            <span>
              Showing {Math.min(visibleCount, filteredFirms.length)} of {filteredFirms.length} chambers in {region}
            </span>
            {filteredFirms.length !== firms.length && (
              <span>{firms.length} total in {region}</span>
            )}
          </div>
          {filteredFirms.slice(0, visibleCount).map((firm) => (
            <article key={firm.id} className="py-10 border-b border-[var(--line)]">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-7">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-[28px] sm:text-[36px] font-normal leading-tight text-[var(--text)]">{firm.name}</h2>
                    <span className="text-[12px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-[14px] bg-[var(--bg)] border border-[var(--line)] text-[var(--text-secondary)]">
                      {firm.city} · {firm.region}
                    </span>
                    <span className="text-[12px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-[14px] bg-[var(--surface-raised)] border border-[var(--line)] text-[var(--olive)]">
                      Directory listing · Verify directly
                    </span>
                  </div>
                  <p className="text-base text-[var(--olive)]">{firm.leadCounsel}</p>
                  <div className="flex flex-wrap gap-x-5 gap-y-1.5 pt-2">
                    {firm.specialties.map((s) => (
                      <span
                        key={s}
                        className="text-[12px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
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
                    className="min-h-[44px] px-5 py-2.5 rounded-[14px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] text-xs font-semibold editorial-transition"
                  >
                    Request consultation
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-sm">
                <div className="space-y-2">
                  <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--olive)]">
                    Practice Overview
                  </span>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {firm.recentNews || "Commercial & statutory representation."}
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--olive)]">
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

                <div className="space-y-2 lg:border-l lg:border-[var(--line)] lg:pl-8">
                  <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text)]">
                    Listed Chambers Details
                  </span>
                  <div className="space-y-1.5 text-[var(--text)] pt-1">
                    {firm.contact.phone && !/unlisted|0000-000000/i.test(firm.contact.phone) && (
                      <p>
                        <strong className="text-[var(--text-secondary)] font-normal">Tel:</strong> {firm.contact.phone}
                      </p>
                    )}
                    {firm.contact.email && !/^unlisted@/i.test(firm.contact.email) && (
                      <p>
                        <strong className="text-[var(--text-secondary)] font-normal">Email:</strong>{" "}
                        <a href={`mailto:${firm.contact.email}`} className="text-[var(--olive)] hover:underline">
                          {firm.contact.email}
                        </a>
                      </p>
                    )}
                    {(!firm.contact.phone || /unlisted|0000-000000/i.test(firm.contact.phone)) &&
                      (!firm.contact.email || /^unlisted@/i.test(firm.contact.email)) && (
                        <p className="text-[var(--text-muted)]">Direct contact not listed. Use the chambers address below.</p>
                      )}
                    <p>
                      <strong className="text-[var(--text-secondary)] font-normal">Address:</strong> {firm.contact.address}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
          {filteredFirms.length > visibleCount && (
            <div className="pt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 20)}
                className="min-h-[44px] px-6 py-2.5 rounded-[14px] border border-[var(--line-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-mono uppercase tracking-[0.14em] text-[var(--text)] editorial-transition"
              >
                Show more chambers ({filteredFirms.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
