"use client";

import React, { useEffect, useState } from "react";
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
    meta: "Sample analysis · 3 statutory risk vectors · Contract Act 1872 & Competition Act 2012",
    clauseRef: "Clause 3.1",
    clauseTitle: "Post-Termination Restraint of Trade",
    severity: "High risk",
    citation: "Contract Act 1872 (BD), s. 27",
    summary:
      "Post-termination territorial trade bans are void unless tied to a lawful sale of goodwill. Recommended redraft narrows restriction to confidential information protection.",
  },
  {
    id: "JRS-2026-4B9E1A",
    jurisdiction: "United States · US Federal & State",
    title: "Cross-Border Exclusive Distribution Agreement",
    meta: "Sample analysis · Vertical restraint & liquidated damages review · 15 U.S.C. § 1 & UCC § 2-718",
    clauseRef: "Clause 6.4",
    clauseTitle: "Minimum Resale Price & Penalty Forfeiture",
    severity: "High risk",
    citation: "15 U.S.C. § 1 · UCC § 2-718",
    summary:
      "Coercive resale price maintenance and disproportionate liquidated damages create antitrust scrutiny and unenforceability as a penalty.",
  },
  {
    id: "JRS-2026-7C2D5F",
    jurisdiction: "European Union · EU Competition & Data",
    title: "European Master Services & Supply Framework",
    meta: "Sample analysis · Hardcore vertical restriction & data transfer audit · VBER 2022/720 & GDPR",
    clauseRef: "Clause 9.2",
    clauseTitle: "Passive Sales Ban & Post-Term Non-Compete",
    severity: "Moderate",
    citation: "Commission Regulation (EU) 2022/720, Art. 4–5",
    summary:
      "Restrictions on passive cross-border sales remove the block exemption safe harbour; non-compete obligations exceeding five years require narrowing.",
  },
];

interface DirectoryFirm {
  region: "BD" | "US" | "EU";
  name: string;
  location: string;
  practice: string[];
  rating: string;
  positioning: string;
}

const DIRECTORY_PREVIEW: DirectoryFirm[] = [
  {
    region: "BD",
    name: "Kamal Hossain & Associates",
    location: "Dhaka, Bangladesh",
    practice: ["Commercial Contracts", "Arbitration", "Corporate & Regulatory"],
    rating: "9.4",
    positioning: "Senior Supreme Court chambers advising on cross-border commercial instruments and statutory enforceability.",
  },
  {
    region: "BD",
    name: "Huq & Company",
    location: "Dhaka, Bangladesh",
    practice: ["Commercial Litigation", "Banking & Finance", "Labour Compliance"],
    rating: "9.2",
    positioning: "Full-service corporate and dispute resolution practice handling high-value commercial agreements.",
  },
  {
    region: "US",
    name: "Whitmore & Sterling LLP",
    location: "New York, United States",
    practice: ["Cross-Border M&A", "Antitrust & Distribution", "Commercial Arbitration"],
    rating: "9.3",
    positioning: "Advises international enterprises on U.S. commercial enforceability, antitrust exposure, and UCC remedies.",
  },
  {
    region: "US",
    name: "Mercer Hollis Counsel",
    location: "San Francisco, United States",
    practice: ["Technology Licensing", "Commercial Contracts", "Data Governance"],
    rating: "9.0",
    positioning: "Commercial transactions and regulatory defense counsel for cross-border enterprise agreements.",
  },
  {
    region: "EU",
    name: "Van Der Berg & Partners",
    location: "Brussels, European Union",
    practice: ["EU Competition (VBER)", "GDPR Compliance", "Cross-Border Trade"],
    rating: "9.4",
    positioning: "European regulatory and competition counsel focusing on vertical agreements and digital compliance.",
  },
  {
    region: "EU",
    name: "Lindqvist Commercial Law",
    location: "Frankfurt, European Union",
    practice: ["Industrial Supply", "International Arbitration", "Corporate Law"],
    rating: "9.1",
    positioning: "Represents European and international counterparties in commercial contract structuring and disputes.",
  },
];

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
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = SAMPLE_MEMORANDA[index];
  const prevSlide = () => setIndex((i) => (i - 1 + SAMPLE_MEMORANDA.length) % SAMPLE_MEMORANDA.length);
  const nextSlide = () => setIndex((i) => (i + 1) % SAMPLE_MEMORANDA.length);

  return (
    <section
      aria-label="Featured statutory memoranda"
      className="py-[clamp(72px,10vw,144px)] bg-[#F6F1E7] border-b border-[#D8D0BF]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="max-w-[1440px] mx-auto px-[clamp(20px,5vw,72px)]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-[#7A7D2E]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5F6224] font-medium">
              Featured statutory memoranda
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="min-h-[40px] px-3.5 rounded-[4px] border border-[#D8D0BF] text-xs font-mono text-[#5C5A52] hover:border-[#101E33] hover:text-[#101E33] editorial-transition"
          >
            {paused ? "Resume rotation" : "Pause rotation"}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Jurisdiction, huge title, meta, link */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#D8D0BF] bg-[#EFE7D8] font-mono text-[11px] uppercase tracking-[0.14em] text-[#101E33]">
              Sample analysis · {current.jurisdiction}
            </div>

            <h2 className="text-[clamp(32px,4.2vw,58px)] font-light text-[#101E33] leading-[1.06] tracking-[-0.025em]">
              {current.title}
            </h2>

            <p className="text-base text-[#5C5A52] leading-relaxed max-w-xl">
              {current.meta}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                href="/analyze"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#101E33] hover:underline underline-offset-4 group"
              >
                <span>Analyze an agreement</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 editorial-transition" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>

            {/* Carousel Arrows (56px circles) & Dash Progress */}
            <div className="pt-6 flex items-center gap-5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous sample memorandum"
                  className="w-14 h-14 rounded-full bg-[#101E33] hover:bg-[#1B2F4D] text-[#F6F1E7] flex items-center justify-center editorial-transition"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next sample memorandum"
                  className="w-14 h-14 rounded-full bg-[#7A7D2E] hover:bg-[#5F6224] text-[#F6F1E7] flex items-center justify-center editorial-transition"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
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
                    className={`h-[3px] editorial-transition ${
                      idx === index ? "w-10 bg-[#7A7D2E]" : "w-5 bg-[#D8D0BF] hover:bg-[#5C5A52]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Sharp foreground report panel over darkened Navy backdrop */}
          <div className="lg:col-span-6">
            <div className="relative bg-[#101E33] p-5 sm:p-8 lg:p-10 rounded-[4px]">
              <div className="bg-[#FFFCF6] border border-[#D8D0BF] rounded-[4px] p-6 sm:p-8 space-y-5 shadow-[0_18px_50px_rgba(16,30,51,0.22)]">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D8D0BF]">
                  <span className="font-mono text-xs text-[#5C5A52] tabular-nums">
                    REF: {current.id}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-[#ECFDF3] text-[#067647] border border-[#067647]/20">
                    Verified statutory basis
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[#101E33]">
                      {current.clauseRef} — {current.clauseTitle}
                    </span>
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full font-semibold ${
                        current.severity === "High risk"
                          ? "bg-[#FEF3F2] text-[#B42318] border border-[#B42318]/20"
                          : "bg-[#FFFAEB] text-[#B54708] border border-[#B54708]/20"
                      }`}
                    >
                      {current.severity}
                    </span>
                  </div>

                  <p className="font-mono text-xs text-[#5F6224]">
                    Authority: {current.citation}
                  </p>

                  <p className="text-sm text-[#171713] leading-relaxed">
                    {current.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D8D0BF] flex items-center justify-between text-xs text-[#5C5A52]">
                  <span>Institutional PDF memorandum ready</span>
                  <span className="font-mono text-[#101E33]">Sample analysis</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function JurisdictionCounselDiscovery() {
  const [region, setRegion] = useState<"BD" | "US" | "EU">("BD");
  const filtered = DIRECTORY_PREVIEW.filter((f) => f.region === region);

  const regions: Array<{ code: "BD" | "US" | "EU"; label: string; stat: string }> = [
    { code: "BD", label: "Bangladesh", stat: "Supreme Court & Commercial Chambers" },
    { code: "US", label: "United States", stat: "Federal & Cross-Border Counsel" },
    { code: "EU", label: "European Union", stat: "Competition & Regulatory Chambers" },
  ];

  return (
    <section className="relative py-[clamp(72px,10vw,144px)] bg-[#F6F1E7] border-b border-[#D8D0BF] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-[clamp(20px,5vw,72px)] relative">
        <div
          aria-hidden="true"
          className="chapter-outline text-[clamp(64px,13vw,180px)] font-light uppercase select-none -mb-8 sm:-mb-12"
        >
          COUNSEL
        </div>

        <div className="relative z-10 max-w-2xl space-y-4 mb-10">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-[#7A7D2E]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5F6224] font-medium">
              Jurisdiction &amp; counsel discovery
            </span>
          </div>
          <h2 className="text-[clamp(34px,4.5vw,60px)] font-light text-[#101E33] leading-[1.05]">
            Regional advocates matched to your governing law.
          </h2>
        </div>

        {/* Dark Navy Jurisdiction Panel with Olive Markers */}
        <div className="bg-[#101E33] text-[#F6F1E7] rounded-[4px] p-6 sm:p-10 pb-14 sm:pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {regions.map((r) => {
              const active = region === r.code;
              return (
                <button
                  key={r.code}
                  type="button"
                  onClick={() => setRegion(r.code)}
                  className={`text-left p-5 rounded-[4px] border editorial-transition min-h-[44px] ${
                    active
                      ? "border-[#A6A84F] bg-[#1B2F4D]"
                      : "border-[#F6F1E7]/15 bg-transparent hover:border-[#F6F1E7]/40"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A6A84F]">
                      {r.code}
                    </span>
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        active ? "bg-[#A6A84F]" : "bg-[#F6F1E7]/25"
                      }`}
                    />
                  </div>
                  <p className="text-xl font-light text-[#F6F1E7]">{r.label}</p>
                  <p className="text-xs text-[#F6F1E7]/70 mt-1">{r.stat}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Overlapping Filter Bar */}
        <div className="-mt-7 mx-3 sm:mx-8 relative z-20 bg-[#FFFCF6] border border-[#D8D0BF] rounded-[4px] p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter directory by region">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5C5A52] mr-2">
              Region
            </span>
            {(["BD", "US", "EU"] as const).map((code) => (
              <button
                key={code}
                type="button"
                role="tab"
                aria-selected={region === code}
                onClick={() => setRegion(code)}
                className={`min-h-[40px] px-4 rounded-full font-mono text-xs editorial-transition ${
                  region === code
                    ? "bg-[#101E33] text-[#F6F1E7]"
                    : "border border-[#D8D0BF] text-[#5C5A52] hover:border-[#101E33] hover:text-[#101E33]"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <Link
            href="/lawyers"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#101E33] hover:underline underline-offset-4"
          >
            <span>Open full regional directory</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>

        {/* Hairline Firm Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {filtered.map((firm) => (
            <div
              key={firm.name}
              className="bg-[#FFFCF6] border border-[#D8D0BF] hover:border-[#101E33] rounded-[4px] p-6 sm:p-8 flex flex-col justify-between gap-6 editorial-transition"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="text-2xl font-light text-[#101E33]">{firm.name}</h3>
                  <p className="text-xs font-mono text-[#5C5A52]">{firm.location}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="block text-3xl font-light text-[#101E33] tabular-nums leading-none">
                    {firm.rating}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5F6224]">
                    AI case rating
                  </span>
                </div>
              </div>

              <p className="text-sm text-[#5C5A52] leading-relaxed">{firm.positioning}</p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#D8D0BF]">
                <div className="flex flex-wrap gap-1.5">
                  {firm.practice.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-0.5 rounded-full border border-[#D8D0BF] text-[#5C5A52]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href="/lawyers"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#101E33] hover:underline underline-offset-4"
                >
                  <span>Request consultation</span>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
