"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface SampleMemo {
  id: string;
  jurisdiction: string;
  title: string;
  meta: string;
  clauseRef: string;
  clauseTitle: string;
  severity: "High risk" | "Moderate";
  citation: string;
  summary: string;
}

const SAMPLE_MEMORANDA: SampleMemo[] = [
  {
    id: "JRS-2026-8F4A2C",
    jurisdiction: "Bangladesh · BD Governing Law",
    title: "Commercial Supply & Distribution Agreement",
    meta: "Illustrative sample analysis · Contract Act 1872 & Competition Act 2012",
    clauseRef: "Clause 3.1",
    clauseTitle: "Post-Termination Restraint of Trade",
    severity: "High risk",
    citation: "Contract Act 1872 (BD), s. 27",
    summary:
      "Post-termination territorial trade bans are generally void unless tied to a lawful sale of goodwill. Suggested redraft narrows restrictions to confidential information.",
  },
  {
    id: "JRS-2026-4B9E1A",
    jurisdiction: "United States · US Federal & State",
    title: "Cross-Border Exclusive Distribution Agreement",
    meta: "Illustrative sample analysis · Vertical restraint & liquidated damages review",
    clauseRef: "Clause 6.4",
    clauseTitle: "Minimum Resale Price & Penalty Forfeiture",
    severity: "High risk",
    citation: "15 U.S.C. § 1 · UCC § 2-718",
    summary:
      "Coercive resale price maintenance and disproportionate liquidated damages create antitrust exposure and risk unenforceability as a penalty.",
  },
  {
    id: "JRS-2026-7C2D5F",
    jurisdiction: "European Union · EU Competition & Data",
    title: "European Master Services & Supply Framework",
    meta: "Illustrative sample analysis · Vertical restriction & data transfer review",
    clauseRef: "Clause 9.2",
    clauseTitle: "Passive Sales Ban & Post-Term Non-Compete",
    severity: "Moderate",
    citation: "Commission Regulation (EU) 2022/720, Art. 4–5",
    summary:
      "Restrictions on passive cross-border sales remove the block exemption safe harbour; non-compete obligations exceeding five years require narrowing.",
  },
];

interface SampleFirm {
  region: "BD" | "US" | "EU";
  name: string;
  location: string;
  practice: string[];
  positioning: string;
}

const SAMPLE_DIRECTORY: SampleFirm[] = [
  {
    region: "BD",
    name: "Sample Commercial Chambers — Dhaka",
    location: "Dhaka, Bangladesh (Sample entry)",
    practice: ["Commercial Contracts", "Arbitration", "Corporate & Regulatory"],
    positioning: "Illustrative directory profile for commercial contract enforceability and arbitration matters under Bangladesh law.",
  },
  {
    region: "BD",
    name: "Sample Litigation & Finance Practice — Dhaka",
    location: "Dhaka, Bangladesh (Sample entry)",
    practice: ["Commercial Litigation", "Banking & Finance", "Labour Law"],
    positioning: "Illustrative directory profile for commercial disputes, regulatory compliance, and corporate advisory.",
  },
  {
    region: "US",
    name: "Sample Cross-Border Counsel — New York",
    location: "New York, United States (Sample entry)",
    practice: ["Cross-Border Transactions", "Antitrust & Distribution", "Commercial Arbitration"],
    positioning: "Illustrative directory profile for U.S. commercial enforceability, antitrust exposure, and UCC remedies.",
  },
  {
    region: "US",
    name: "Sample Technology & Trade Practice — San Francisco",
    location: "San Francisco, United States (Sample entry)",
    practice: ["Commercial Licensing", "Data Governance", "Enterprise Agreements"],
    positioning: "Illustrative directory profile for enterprise licensing and cross-border commercial agreements.",
  },
  {
    region: "EU",
    name: "Sample Competition & Trade Chambers — Brussels",
    location: "Brussels, European Union (Sample entry)",
    practice: ["EU Competition (VBER)", "Data Protection", "Cross-Border Trade"],
    positioning: "Illustrative directory profile for European vertical agreements and regulatory compliance.",
  },
  {
    region: "EU",
    name: "Sample Commercial Law Practice — Frankfurt",
    location: "Frankfurt, European Union (Sample entry)",
    practice: ["Industrial Supply", "International Arbitration", "Corporate Law"],
    positioning: "Illustrative directory profile for European commercial contract structuring and dispute resolution.",
  },
];

export function ProofMarqueeBand() {
  const [paused, setPaused] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setOffscreen(!entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const marqueeText =
    "BD · US · EU — CLAUSE-LEVEL FINDINGS — STATUTORY CITATION REFERENCES — INSTITUTIONAL PDF MEMORANDUM — REGIONAL COUNSEL DIRECTORY — ";

  return (
    <div
      ref={wrapRef}
      data-paused={paused || offscreen ? "true" : "false"}
      className="bg-[var(--surface-raised)] text-[var(--text)] border-y border-[var(--line)] juris-marquee-wrap"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)] py-3 flex items-center gap-4">
        <div className="flex-1 overflow-hidden">
          <div className="juris-marquee-track text-xs font-medium uppercase tracking-[0.24em] text-[var(--olive)]">
            <span className="px-4">{marqueeText}{marqueeText}</span>
            <span className="px-4" aria-hidden="true">{marqueeText}{marqueeText}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="shrink-0 min-h-[44px] px-3.5 rounded-[2px] border border-[var(--line-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-mono text-[var(--text)] editorial-transition"
        >
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
    </div>
  );
}

export function FeaturedMemorandaCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SAMPLE_MEMORANDA.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [paused]);

  const current = SAMPLE_MEMORANDA[index];
  const prevSlide = () => setIndex((i) => (i - 1 + SAMPLE_MEMORANDA.length) % SAMPLE_MEMORANDA.length);
  const nextSlide = () => setIndex((i) => (i + 1) % SAMPLE_MEMORANDA.length);

  return (
    <section
      aria-label="Featured sample memoranda"
      className="py-16 sm:py-20 lg:py-24 bg-[var(--bg)] border-b border-[var(--line)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-[var(--olive)]" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--olive)] font-medium">
              Featured sample memoranda
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="min-h-[44px] px-3.5 rounded-[2px] border border-[var(--line-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-mono text-[var(--text)] editorial-transition"
          >
            {paused ? "Resume rotation" : "Pause rotation"}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] border border-[var(--line-strong)] bg-[var(--surface-raised)] text-xs font-medium uppercase tracking-[0.24em] text-[var(--text-secondary)]">
              Sample analysis · {current.jurisdiction}
            </div>

            <h2 className="text-[clamp(28px,3.8vw,48px)] font-light text-[var(--text)] leading-[1.08] tracking-[-0.025em]">
              {current.title}
            </h2>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
              {current.meta}
            </p>

            <div className="pt-1">
              <Link
                href="/analyze"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[var(--olive)] hover:underline underline-offset-4 group"
              >
                <span>Analyze an agreement</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 editorial-transition" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>

            {/* Square-ish 48px Carousel Controls & Accessible Progress Tabs */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous sample memorandum"
                  className="w-12 h-12 rounded-[2px] border border-[var(--line-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--text)] flex items-center justify-center editorial-transition"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next sample memorandum"
                  className="w-12 h-12 rounded-[2px] border border-[var(--olive)] bg-[var(--surface-selected)] hover:bg-[var(--surface-hover)] text-[var(--text)] flex items-center justify-center editorial-transition"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>

              <div className="flex items-center gap-2" role="tablist" aria-label="Select sample memorandum">
                {SAMPLE_MEMORANDA.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === index}
                    aria-label={`View sample ${idx + 1}: ${item.title}`}
                    onClick={() => setIndex(idx)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center"
                  >
                    <span
                      className={`block h-[3px] editorial-transition ${
                        idx === index ? "w-9 bg-[var(--olive)]" : "w-5 bg-[var(--line-strong)]"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[var(--bg-deep)] border border-[var(--line)] p-4 sm:p-6 rounded-[2px]">
              <div className="bg-[var(--surface)] border border-[var(--line-strong)] rounded-[2px] p-5 sm:p-7 space-y-5 shadow-[0_18px_46px_var(--shadow)]">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--line)]">
                  <span className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                    SAMPLE REF: {current.id}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.24em] px-2.5 py-0.5 rounded-[2px] bg-[var(--verified-bg)] text-[var(--verified-text)] border border-[var(--verified-text)]/25">
                    Citation-linked
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[var(--text)]">
                      {current.clauseRef} — {current.clauseTitle}
                    </span>
                    <span
                      className={`text-xs font-medium uppercase tracking-[0.24em] px-2.5 py-0.5 rounded-[2px] font-semibold ${
                        current.severity === "High risk"
                          ? "bg-[var(--risk-high-bg)] text-[var(--risk-high-text)] border border-[var(--risk-high-text)]/25"
                          : "bg-[var(--risk-moderate-bg)] text-[var(--risk-moderate-text)] border border-[var(--risk-moderate-text)]/25"
                      }`}
                    >
                      {current.severity}
                    </span>
                  </div>

                  <p className="font-mono text-xs text-[var(--olive)]">
                    Statutory reference: {current.citation}
                  </p>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {current.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span>Formal memorandum format</span>
                  <span className="font-mono text-[var(--text-secondary)]">Illustrative sample</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface LivePublicFirm {
  id: string;
  name: string;
  leadCounsel: string;
  region: "BD" | "US" | "EU";
  city: string;
  specialties: string[];
  experienceYears: number;
  recentNews: string;
}

export function JurisdictionCounselDiscovery() {
  const [region, setRegion] = useState<"BD" | "US" | "EU">("BD");
  const [liveFirms, setLiveFirms] = useState<LivePublicFirm[] | null>(null);
  const [totalInRegion, setTotalInRegion] = useState<number | null>(null);
  const [loadingRegion, setLoadingRegion] = useState(true);

  useEffect(() => {
    let active = true;
    setLoadingRegion(true);
    fetch(`/api/law-firms?public=1&region=${region}&limit=4`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active) return;
        if (data && Array.isArray(data.lawFirms) && data.lawFirms.length > 0) {
          setLiveFirms(data.lawFirms);
          setTotalInRegion(typeof data.totalInRegion === "number" ? data.totalInRegion : data.lawFirms.length);
        } else {
          setLiveFirms(null);
          setTotalInRegion(null);
        }
      })
      .catch(() => {
        if (active) {
          setLiveFirms(null);
          setTotalInRegion(null);
        }
      })
      .finally(() => {
        if (active) setLoadingRegion(false);
      });
    return () => {
      active = false;
    };
  }, [region]);

  const fallback = SAMPLE_DIRECTORY.filter((f) => f.region === region);

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-[var(--bg)] border-b border-[var(--line)] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)] relative">
        <div
          aria-hidden="true"
          className="chapter-outline text-[clamp(56px,11vw,148px)] font-light uppercase select-none mb-4 opacity-70"
        >
          COUNSEL
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[var(--olive)]" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--olive)] font-medium">
                {totalInRegion
                  ? `Regional counsel directory · ${totalInRegion} chambers in ${region}`
                  : "Regional counsel directory"}
              </span>
            </div>
            <h2 className="text-[clamp(30px,4vw,52px)] font-light text-[var(--text)] leading-[1.06]">
              Explore regional chambers by governing law.
            </h2>
          </div>

          {/* Single unified BD / US / EU region selector */}
          <div className="bg-[var(--surface)] border border-[var(--line-strong)] rounded-[2px] p-2 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--text-muted)] px-2">
              Region
            </span>
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Filter regional counsel directory by region">
              {(["BD", "US", "EU"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  role="tab"
                  aria-selected={region === code}
                  onClick={() => setRegion(code)}
                  className={`min-w-[48px] min-h-[44px] px-4 rounded-[2px] font-mono text-xs editorial-transition border ${
                    region === code
                      ? "bg-[var(--surface-selected)] text-[var(--text)] border-[var(--olive)] font-medium"
                      : "bg-transparent text-[var(--text-secondary)] border-transparent hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loadingRegion ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" aria-busy="true">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="bg-[var(--surface)] border border-[var(--line)] rounded-[2px] p-6 sm:p-7 space-y-4 animate-pulse"
              >
                <div className="h-3 w-32 bg-[var(--surface-raised)] rounded-[2px]" />
                <div className="h-6 w-2/3 bg-[var(--surface-raised)] rounded-[2px]" />
                <div className="h-12 w-full bg-[var(--bg)] rounded-[2px]" />
              </div>
            ))}
          </div>
        ) : liveFirms && liveFirms.length > 0 ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {liveFirms.map((firm) => (
                <div
                  key={firm.id}
                  className="bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--line-strong)] rounded-[2px] p-6 sm:p-7 flex flex-col justify-between gap-5 editorial-transition"
                >
                  <div className="space-y-1.5">
                    <span className="inline-block text-xs font-medium uppercase tracking-[0.24em] text-[var(--olive)]">
                      {firm.region} · {firm.city}
                    </span>
                    <h3 className="text-xl font-normal text-[var(--text)]">{firm.name}</h3>
                    <p className="text-xs font-mono text-[var(--text-muted)]">
                      {firm.leadCounsel} · {firm.experienceYears} yrs
                    </p>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                    {firm.recentNews || "Commercial & statutory representation."}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--line)]">
                    <div className="flex flex-wrap gap-1.5">
                      {firm.specialties.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--surface-raised)] text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/lawyers?region=${firm.region}&firm=${encodeURIComponent(firm.name)}`}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-medium text-[var(--olive)] hover:underline underline-offset-4"
                    >
                      <span>Request consultation</span>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {totalInRegion && totalInRegion > liveFirms.length && (
              <div className="flex justify-end">
                <Link
                  href={`/lawyers?region=${region}`}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[2px] border border-[var(--line-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-mono uppercase tracking-[0.14em] text-[var(--text)] editorial-transition"
                >
                  <span>Explore all {totalInRegion} chambers in {region}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fallback.map((firm) => (
              <div
                key={firm.name}
                className="bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--line-strong)] rounded-[2px] p-6 sm:p-7 flex flex-col justify-between gap-5 editorial-transition"
              >
                <div className="space-y-1.5">
                  <span className="inline-block text-xs font-medium uppercase tracking-[0.24em] text-[var(--olive)]">
                    Sample directory entry · {firm.region}
                  </span>
                  <h3 className="text-xl font-normal text-[var(--text)]">{firm.name}</h3>
                  <p className="text-xs font-mono text-[var(--text-muted)]">{firm.location}</p>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{firm.positioning}</p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--line)]">
                  <div className="flex flex-wrap gap-1.5">
                    {firm.practice.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--surface-raised)] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/lawyers?region=${firm.region}&firm=${encodeURIComponent(firm.name)}`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-medium text-[var(--olive)] hover:underline underline-offset-4"
                  >
                    <span>Request consultation</span>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
