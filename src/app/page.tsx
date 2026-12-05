import React from "react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="space-y-16 pb-12">
      {/* Obsidian-Ink & Champagne Gold Hero Section */}
      <section className="editorial-grid-bg rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] text-xs text-[#475569]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
              Bangladesh · United States · European Union
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[4rem] font-semibold text-[#0F172A] leading-[1.06] tracking-[-0.025em]">
              Authoritative legal counsel for every contract you sign.
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-[#475569] max-w-xl leading-[1.55] font-normal">
              Juris AI examines commercial agreements against statutory codes,
              identifies unenforceable clauses, prepares institutional legal
              memoranda, and connects you with top-rated advocates in your region.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-5">
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold editorial-transition"
              >
                <span>Get Started</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <span className="text-xs text-[#64748B]">
                Statutory &amp; precedent grounded
              </span>
            </div>
          </div>

          {/* Product Stage Card */}
          <div className="lg:col-span-5">
            <div className="glass-vellum rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
                <span className="text-xs font-mono text-[#475569] tabular-nums">
                  JRS-2026-8F4A2C
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-md bg-[#E9EFF8] text-[#1E40AF] border border-[#BFDBFE] font-medium">
                  BD Governing Law
                </span>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-bold text-xl font-light text-[#0F172A] tracking-tight">
                    Commercial Supply &amp; Distribution Agreement
                  </h3>
                  <p className="text-xs text-[#475569] mt-1 tabular-nums">
                    3 Statutory Risk Vectors · Formal Letterhead Ready
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="p-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-medium text-[#0F172A]">
                        Clause 3.1 — Post-Termination Restraint
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-md bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]">
                        High risk
                      </span>
                    </div>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      Void under Section 27 of the Contract Act 1872; post-termination
                      territorial trade bans are unenforceable unless tied to goodwill sale.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-medium text-[#0F172A]">
                        Clause 2.3 — Stipulated Penalty Interest
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-md bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                        Moderate
                      </span>
                    </div>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      Subject to reasonable compensation limits under Section 74;
                      automatic punitive forfeiture will be reduced by courts.
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#047857]">
                  <span className="inline-flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Verified statutory citations
                  </span>
                  <span className="text-[#2563EB]">Institutional PDF export</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Capabilities */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="vellum-card p-6 space-y-3">
          <span className="text-xs font-mono text-[#2563EB] tabular-nums">
            01 · Document Analyzer
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Statutory Clause Audit
          </h2>
          <p className="text-sm text-[#475569] leading-relaxed">
            Upload agreements, select your governing jurisdiction, and add case
            context. Receive structured risk findings and formal letterhead memoranda
            ready for submission to legal institutions.
          </p>
        </div>

        <div className="vellum-card p-6 space-y-3">
          <span className="text-xs font-mono text-[#2563EB] tabular-nums">
            02 · Legal Copilot
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Strategic Case Counsel
          </h2>
          <p className="text-sm text-[#475569] leading-relaxed">
            Expand any analysis report directly into your private Copilot workspace.
            Review actionable next steps, negotiation leverage, and statutory remedies
            tailored to your case.
          </p>
        </div>

        <div className="vellum-card p-6 space-y-3">
          <span className="text-xs font-mono text-[#2563EB] tabular-nums">
            03 · Regional Law Firms
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Verified Counsel Matching
          </h2>
          <p className="text-sm text-[#475569] leading-relaxed">
            Browse top-rated law firms and barristers in your region, complete with
            AI-evaluated case ratings, practice histories, and direct representation
            contact details.
          </p>
        </div>
      </section>
    </div>
  );
}
