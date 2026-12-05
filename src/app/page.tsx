import React from "react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="space-y-16 pb-12">
      {/* Obsidian-Ink & Champagne Gold Hero Section */}
      <section className="editorial-grid-bg rounded-2xl border border-white/[0.08] bg-[#121422] px-5 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg border border-white/[0.08] bg-[#181A2B] text-xs text-[#A9AEC2]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6A86E]" />
              Bangladesh · United States · European Union
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[4rem] font-serif font-normal text-[#F2EFE9] leading-[1.06] tracking-[-0.025em]">
              Authoritative legal counsel for every contract you sign.
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-[#A9AEC2] max-w-xl leading-[1.55] font-normal">
              Juris AI examines commercial agreements against statutory codes,
              identifies unenforceable clauses, prepares institutional legal
              memoranda, and connects you with top-rated advocates in your region.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-5">
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-lg bg-[#D6A86E] hover:bg-[#C49356] text-[#0D0E18] text-sm font-semibold editorial-transition"
              >
                <span>Get Started</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <span className="text-xs text-[#858BA3]">
                Statutory &amp; precedent grounded
              </span>
            </div>
          </div>

          {/* Product Stage Card */}
          <div className="lg:col-span-5">
            <div className="glass-vellum rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-white/[0.08] bg-[#131220]/70 flex items-center justify-between">
                <span className="text-xs font-mono text-[#B4B0C2] tabular-nums">
                  JRS-2026-8F4A2C
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-md bg-[#D6A86E]/15 text-[#D6A86E] border border-[#D6A86E]/25 font-medium">
                  BD Governing Law
                </span>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-serif text-xl font-light text-[#F2EFE9] tracking-tight">
                    Commercial Supply &amp; Distribution Agreement
                  </h3>
                  <p className="text-xs text-[#B4B0C2] mt-1 tabular-nums">
                    3 Statutory Risk Vectors · Formal Letterhead Ready
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="p-4 rounded-lg border border-white/[0.08] bg-[#131220]/80">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-medium text-[#F2EFE9]">
                        Clause 3.1 — Post-Termination Restraint
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-md bg-[#3B181C] text-[#F5A3A8] border border-[#6E2830]">
                        High risk
                      </span>
                    </div>
                    <p className="text-xs text-[#B4B0C2] leading-relaxed">
                      Void under Section 27 of the Contract Act 1872; post-termination
                      territorial trade bans are unenforceable unless tied to goodwill sale.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg border border-white/[0.08] bg-[#131220]/80">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-medium text-[#F2EFE9]">
                        Clause 2.3 — Stipulated Penalty Interest
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-md bg-[#362814] text-[#F2C97D] border border-[#664A1E]">
                        Moderate
                      </span>
                    </div>
                    <p className="text-xs text-[#B4B0C2] leading-relaxed">
                      Subject to reasonable compensation limits under Section 74;
                      automatic punitive forfeiture will be reduced by courts.
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#7DD3B0]">
                  <span className="inline-flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Verified statutory citations
                  </span>
                  <span className="text-[#D6A86E]">Institutional PDF export</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Capabilities */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="vellum-card p-6 space-y-3">
          <span className="text-xs font-mono text-[#D6A86E] tabular-nums">
            01 · Document Analyzer
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#F2EFE9]">
            Statutory Clause Audit
          </h2>
          <p className="text-sm text-[#B4B0C2] leading-relaxed">
            Upload agreements, select your governing jurisdiction, and add case
            context. Receive structured risk findings and formal letterhead memoranda
            ready for submission to legal institutions.
          </p>
        </div>

        <div className="vellum-card p-6 space-y-3">
          <span className="text-xs font-mono text-[#D6A86E] tabular-nums">
            02 · Legal Copilot
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#F2EFE9]">
            Strategic Case Counsel
          </h2>
          <p className="text-sm text-[#B4B0C2] leading-relaxed">
            Expand any analysis report directly into your private Copilot workspace.
            Review actionable next steps, negotiation leverage, and statutory remedies
            tailored to your case.
          </p>
        </div>

        <div className="vellum-card p-6 space-y-3">
          <span className="text-xs font-mono text-[#D6A86E] tabular-nums">
            03 · Regional Law Firms
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#F2EFE9]">
            Verified Counsel Matching
          </h2>
          <p className="text-sm text-[#B4B0C2] leading-relaxed">
            Browse top-rated law firms and barristers in your region, complete with
            AI-evaluated case ratings, practice histories, and direct representation
            contact details.
          </p>
        </div>
      </section>
    </div>
  );
}
