import React from "react";
import Link from "next/link";
import {
  FeaturedMemorandaCarousel,
  JurisdictionCounselDiscovery,
} from "@/components/home-editorial-sections";

export default function LandingPage() {
  const marqueeText =
    "BD · US · EU — CLAUSE-LEVEL FINDINGS — VERIFIED STATUTORY CITATIONS — INSTITUTIONAL PDF EXPORT — REGIONAL COUNSEL MATCHING — ";

  const workflowSteps = [
    {
      num: "01",
      title: "Upload or paste the agreement",
      desc: "Submit PDF, DOCX, or plain-text contracts directly inside your private workspace.",
    },
    {
      num: "02",
      title: "Select governing jurisdiction",
      desc: "Specify Bangladesh, United States, or European Union statutory codes and case objectives.",
    },
    {
      num: "03",
      title: "Receive statutory clause audit",
      desc: "Inspect clause-by-clause risk findings, statutory citations, and recommended replacement drafting.",
    },
    {
      num: "04",
      title: "Continue into Copilot or counsel",
      desc: "Expand any memorandum into strategic Copilot review or request consultation with regional advocates.",
    },
  ];

  return (
    <div className="bg-[#F6F1E7] text-[#171713]">
      {/* SECTION 2: HERO WITH INSET STATUTORY REPORT ARTIFACT */}
      <section className="relative overflow-hidden border-b border-[#D8D0BF] py-14 sm:py-20 lg:py-28">
        <div
          aria-hidden="true"
          className="chapter-outline text-[clamp(80px,18vw,240px)] font-light uppercase absolute -top-4 right-[4vw] opacity-70"
        >
          JURIS
        </div>

        <div className="max-w-[1440px] mx-auto px-[clamp(20px,5vw,72px)] relative z-10">
          <div className="flex items-center gap-3 mb-7 animate-rise">
            <span className="w-6 h-[1.5px] bg-[#7A7D2E]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5F6224] font-medium">
              Bangladesh · United States · European Union
            </span>
          </div>

          <h1 className="text-[clamp(40px,6vw,84px)] font-light text-[#101E33] leading-[1.02] tracking-[-0.03em] max-w-5xl mb-10 sm:mb-14 animate-rise-delay-1">
            Authoritative legal counsel for every contract you sign.
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Supporting copy & primary orange CTA */}
            <div className="lg:col-span-5 space-y-8 animate-rise-delay-2">
              <p className="text-lg sm:text-xl text-[#5C5A52] leading-[1.58] font-normal max-w-lg">
                Juris AI examines commercial agreements against statutory codes,
                identifies unenforceable clauses, prepares institutional legal
                memoranda, and connects you with top-rated advocates in your region.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-[4px] bg-[#E85D1F] hover:bg-[#C94E18] text-white text-sm font-semibold editorial-transition"
                >
                  <span>Get Started</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>

                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#5C5A52]">
                  Statutory &amp; precedent grounded
                </span>
              </div>

              <div className="pt-6 border-t border-[#D8D0BF] grid grid-cols-2 gap-6 text-xs text-[#5C5A52]">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#5F6224] mb-1">
                    Jurisdictions
                  </span>
                  <span>BD · US · EU statutory codes</span>
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#5F6224] mb-1">
                    Output
                  </span>
                  <span>Formal letterhead PDF memorandum</span>
                </div>
              </div>
            </div>

            {/* Inset Sharp Statutory Report Card over Deep Navy Field */}
            <div className="lg:col-span-7 animate-rise-delay-2">
              <div className="bg-[#101E33] p-4 sm:p-7 rounded-[4px]">
                <div className="bg-[#FFFCF6] border border-[#D8D0BF] rounded-[4px] overflow-hidden shadow-[0_18px_50px_rgba(16,30,51,0.22)]">
                  <div className="px-5 sm:px-6 py-4 border-b border-[#D8D0BF] bg-[#EFE7D8]/60 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#101E33] tabular-nums">
                      REF: JRS-2026-8F4A2C
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-[#101E33] text-[#F6F1E7]">
                      BD Governing Law
                    </span>
                  </div>

                  <div className="p-5 sm:p-7 space-y-5">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-normal text-[#101E33] tracking-tight">
                        Commercial Supply &amp; Distribution Agreement
                      </h2>
                      <p className="text-xs text-[#5C5A52] mt-1 font-mono tabular-nums">
                        Sample analysis · 3 statutory risk vectors · Formal letterhead ready
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="p-4 rounded-[4px] border border-[#D8D0BF] bg-[#F6F1E7]/50">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-medium text-[#101E33] font-mono">
                            Clause 3.1 — Post-Termination Restraint
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full bg-[#FEF3F2] text-[#B42318] border border-[#B42318]/20 font-semibold">
                            High risk
                          </span>
                        </div>
                        <p className="text-xs text-[#5C5A52] leading-relaxed">
                          Void under Section 27 of the Contract Act 1872; post-termination
                          territorial trade bans are unenforceable unless tied to goodwill sale.
                        </p>
                      </div>

                      <div className="p-4 rounded-[4px] border border-[#D8D0BF] bg-[#F6F1E7]/50">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-medium text-[#101E33] font-mono">
                            Clause 2.3 — Stipulated Penalty Interest
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full bg-[#FFFAEB] text-[#B54708] border border-[#B54708]/20 font-semibold">
                            Moderate
                          </span>
                        </div>
                        <p className="text-xs text-[#5C5A52] leading-relaxed">
                          Subject to reasonable compensation limits under Section 74;
                          automatic punitive forfeiture will be reduced by courts.
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#D8D0BF] flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-[#067647] font-medium">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        Verified statutory citations
                      </span>
                      <span className="font-mono text-[#101E33]">Institutional PDF export</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: METHODOLOGY STATEMENT & OLIVE PROOF MARQUEE */}
      <section className="py-[clamp(72px,10vw,144px)] bg-[#F6F1E7]">
        <div className="max-w-[1440px] mx-auto px-[clamp(20px,5vw,72px)] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#7A7D2E]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5F6224] font-medium">
                Statutory methodology
              </span>
            </div>
            <h2 className="text-[clamp(30px,4vw,54px)] font-light text-[#101E33] leading-[1.1]">
              Every commercial obligation examined against operative statutory codes—not generic summaries.
            </h2>
            <p className="text-base text-[#5C5A52] leading-relaxed max-w-xl">
              From clause-level enforceability checks to institutional letterhead memoranda and regional advocate matching, Juris AI structures legal review for clarity before signature.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#FFFCF6] border border-[#D8D0BF] rounded-[4px] p-6 sm:p-8 space-y-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6224]">
                Citation verification ledger
              </span>
              <div className="divide-y divide-[#D8D0BF] text-xs">
                <div className="py-3 flex justify-between gap-4">
                  <span className="font-mono text-[#101E33]">Contract Act 1872 (BD), s. 27</span>
                  <span className="text-[#067647] font-mono">Verified</span>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="font-mono text-[#101E33]">Arbitration Act 2001 (BD), s. 11–12</span>
                  <span className="text-[#067647] font-mono">Verified</span>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="font-mono text-[#101E33]">15 U.S.C. § 1 · UCC § 2-718</span>
                  <span className="text-[#067647] font-mono">Verified</span>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="font-mono text-[#101E33]">EU VBER 2022/720, Art. 4–5</span>
                  <span className="text-[#067647] font-mono">Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Olive Proof Marquee */}
      <div className="bg-[#7A7D2E] text-[#F6F1E7] py-4 overflow-hidden juris-marquee-wrap border-y border-[#5F6224]">
        <div className="juris-marquee-track font-mono text-xs uppercase tracking-[0.2em]">
          <span className="px-4">{marqueeText}{marqueeText}</span>
          <span className="px-4" aria-hidden="true">{marqueeText}{marqueeText}</span>
        </div>
      </div>

      {/* SECTION 4: FULL-BLEED NAVY WORKFLOW BAND */}
      <section className="bg-[#101E33] text-[#F6F1E7] py-[clamp(72px,10vw,144px)]">
        <div className="max-w-[1440px] mx-auto px-[clamp(20px,5vw,72px)] space-y-12">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#A6A84F]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A6A84F]">
                From instrument to counsel
              </span>
            </div>
            <h2 className="text-[clamp(34px,4.5vw,60px)] font-light text-[#F6F1E7] leading-[1.06]">
              Four measured steps from draft agreement to formal memorandum.
            </h2>
          </div>

          <div className="h-[1px] w-full bg-[#A6A84F]/40" aria-hidden="true" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#F6F1E7]/15">
            {workflowSteps.map((step) => (
              <div key={step.num} className="py-6 md:py-0 md:px-6 first:md:pl-0 last:md:pr-0 space-y-4">
                <span className="font-mono text-xs text-[#A6A84F] tracking-[0.18em]">
                  {step.num}
                </span>
                <h3 className="text-xl font-light text-[#F6F1E7]">{step.title}</h3>
                <p className="text-sm text-[#F6F1E7]/75 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURED STATUTORY MEMORANDA CAROUSEL */}
      <FeaturedMemorandaCarousel />

      {/* SECTION 6: MANIFESTO / COUNSEL PRINCIPLE */}
      <section className="py-[clamp(80px,12vw,160px)] bg-[#EFE7D8] border-b border-[#D8D0BF]">
        <div className="max-w-[1120px] mx-auto px-[clamp(20px,5vw,72px)] space-y-8">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[1.5px] bg-[#7A7D2E]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5F6224]">
              Counsel principle
            </span>
          </div>
          <p className="text-[clamp(28px,4.2vw,56px)] font-light text-[#101E33] leading-[1.14] tracking-[-0.02em]">
            Statutory analysis should clarify legal exposure with verified citations, while keeping qualified human counsel at the center of every final signature.
          </p>
        </div>
      </section>

      {/* SECTION 7: QUALITATIVE PROOF AROUND CENTRAL ARTIFACT */}
      <section className="py-[clamp(72px,10vw,144px)] bg-[#F6F1E7] border-b border-[#D8D0BF]">
        <div className="max-w-[1440px] mx-auto px-[clamp(20px,5vw,72px)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 divide-y divide-[#D8D0BF]">
              <div className="py-6 first:pt-0">
                <span className="block text-4xl font-light text-[#101E33] tabular-nums">3</span>
                <p className="text-sm font-medium text-[#101E33] mt-1">Governing jurisdictions</p>
                <p className="text-xs text-[#5C5A52] mt-1">Bangladesh, United States, and European Union statutory coverage.</p>
              </div>
              <div className="py-6">
                <span className="block text-2xl font-light text-[#101E33]">Clause-by-clause</span>
                <p className="text-sm font-medium text-[#101E33] mt-1">Structured risk findings</p>
                <p className="text-xs text-[#5C5A52] mt-1">Each defect paired with clause reference, risk severity, and redraft language.</p>
              </div>
            </div>

            <div className="lg:col-span-4 order-first lg:order-none">
              <div className="bg-[#101E33] text-[#F6F1E7] p-6 sm:p-8 rounded-[4px] space-y-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A6A84F]">
                  Institutional output
                </span>
                <h3 className="text-2xl font-light text-[#F6F1E7]">
                  Formal Legal Memorandum
                </h3>
                <ul className="space-y-3 text-xs text-[#F6F1E7]/80 font-mono">
                  <li className="pb-2 border-b border-[#F6F1E7]/15">01 · Executive Legal Opinion</li>
                  <li className="pb-2 border-b border-[#F6F1E7]/15">02 · Statutory Risk Summary Table</li>
                  <li className="pb-2 border-b border-[#F6F1E7]/15">03 · Controlling Statutory Authorities</li>
                  <li className="pb-2 border-b border-[#F6F1E7]/15">04 · Cross-Jurisdiction Comparison</li>
                  <li>05 · Recommended Replacement Drafting</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-4 divide-y divide-[#D8D0BF]">
              <div className="py-6 first:pt-0">
                <span className="block text-2xl font-light text-[#101E33]">Statutory citations</span>
                <p className="text-sm font-medium text-[#101E33] mt-1">Verified authority base</p>
                <p className="text-xs text-[#5C5A52] mt-1">Grounded against operative Acts, sections, and judicial holdings.</p>
              </div>
              <div className="py-6">
                <span className="block text-2xl font-light text-[#101E33]">Regional counsel</span>
                <p className="text-sm font-medium text-[#101E33] mt-1">Direct advocate matching</p>
                <p className="text-xs text-[#5C5A52] mt-1">Connect with chambers aligned to your contract jurisdiction and practice field.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: JURISDICTION & COUNSEL DISCOVERY */}
      <JurisdictionCounselDiscovery />

      {/* SECTION 9: PRODUCT CHAPTERS (ANALYZE / COUNSEL / MATCH) */}
      <section className="py-[clamp(72px,10vw,144px)] bg-[#F6F1E7] border-b border-[#D8D0BF]">
        <div className="max-w-[1440px] mx-auto px-[clamp(20px,5vw,72px)] space-y-20">
          {[
            {
              outline: "ANALYZE",
              eyebrow: "01 · Document Analyzer",
              title: "Statutory Clause Audit",
              desc: "Upload PDF, DOCX, or plain-text agreements, select governing law, and add case context. Receive structured clause findings and formal letterhead memoranda.",
              href: "/analyze",
              cta: "Open Document Analyzer",
            },
            {
              outline: "COUNSEL",
              eyebrow: "02 · Legal Copilot",
              title: "Strategic Case Counsel",
              desc: "Expand any analysis report directly into your private Copilot workspace to explore negotiation leverage, statutory remedies, and replacement drafting.",
              href: "/chat",
              cta: "Open Legal Copilot",
            },
            {
              outline: "MATCH",
              eyebrow: "03 · Regional Law Firms",
              title: "Verified Counsel Matching",
              desc: "Review law firms and barristers across Bangladesh, the United States, and the European Union with practice areas and case-aligned ratings.",
              href: "/lawyers",
              cta: "Browse Law Firms",
            },
          ].map((chapter, idx) => (
            <div
              key={chapter.outline}
              className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-10 border-t border-[#D8D0BF] first:border-t-0 first:pt-0"
            >
              <div className={`lg:col-span-6 space-y-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div
                  aria-hidden="true"
                  className="chapter-outline text-[clamp(52px,9vw,120px)] font-light uppercase -mb-6"
                >
                  {chapter.outline}
                </div>
                <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#5F6224]">
                  {chapter.eyebrow}
                </span>
                <h2 className="text-[clamp(30px,3.8vw,50px)] font-light text-[#101E33]">
                  {chapter.title}
                </h2>
                <p className="text-base text-[#5C5A52] leading-relaxed max-w-lg">
                  {chapter.desc}
                </p>
                <div className="pt-2">
                  <Link
                    href={chapter.href}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-[4px] border border-[#101E33] text-[#101E33] hover:bg-[#101E33] hover:text-[#F6F1E7] text-sm font-medium editorial-transition"
                  >
                    <span>{chapter.cta}</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>

              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="bg-[#FFFCF6] border border-[#D8D0BF] rounded-[4px] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#D8D0BF] font-mono text-xs text-[#5C5A52]">
                    <span>{chapter.eyebrow}</span>
                    <span className="text-[#5F6224]">BD · US · EU</span>
                  </div>
                  <p className="text-sm text-[#171713] leading-relaxed">
                    {chapter.desc}
                  </p>
                  <div className="pt-2 font-mono text-xs text-[#101E33]">
                    Direct route: {chapter.href}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 10: OVERLAPPING PRACTICE CARDS */}
      <section className="py-[clamp(72px,10vw,144px)] bg-[#F6F1E7] border-b border-[#D8D0BF]">
        <div className="max-w-[1440px] mx-auto px-[clamp(20px,5vw,72px)]">
          <h2 className="text-[clamp(44px,8vw,112px)] font-light text-[#101E33] leading-[0.9] tracking-[-0.03em] -mb-4 sm:-mb-7 relative z-10">
            PRACTICE
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-20">
            {[
              { num: "01", label: "Document Analyzer", title: "Statutory Clause Audit", href: "/analyze" },
              { num: "02", label: "Legal Copilot", title: "Strategic Case Counsel", href: "/chat" },
              { num: "03", label: "Regional Law Firms", title: "Verified Counsel Matching", href: "/lawyers" },
            ].map((card) => (
              <Link
                key={card.num}
                href={card.href}
                className="group bg-[#FFFCF6] border border-[#D8D0BF] hover:border-[#101E33] rounded-[4px] p-7 sm:p-8 flex flex-col justify-between min-h-[240px] editorial-transition"
              >
                <div className="space-y-3">
                  <span className="font-mono text-xs text-[#5F6224] tracking-[0.16em]">
                    {card.num} · {card.label}
                  </span>
                  <h3 className="text-2xl font-light text-[#101E33]">{card.title}</h3>
                </div>
                <div className="pt-6 flex items-center justify-between border-t border-[#D8D0BF]">
                  <span className="text-xs font-medium text-[#101E33]">Open workspace</span>
                  <span className="w-10 h-10 rounded-full bg-[#101E33] group-hover:bg-[#7A7D2E] text-[#F6F1E7] flex items-center justify-center editorial-transition">
                    <svg className="w-4 h-4 group-hover:translate-x-0.5 editorial-transition" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: TRUST, CONFIDENTIALITY & HUMAN COUNSEL */}
      <section className="py-[clamp(64px,9vw,120px)] bg-[#EFE7D8] border-b border-[#D8D0BF]">
        <div className="max-w-[1440px] mx-auto px-[clamp(20px,5vw,72px)] space-y-10">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-[#7A7D2E]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5F6224] font-medium">
              Governance &amp; confidentiality
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D8D0BF]">
            {[
              {
                title: "Confidential workspace",
                desc: "Uploaded and pasted contracts are processed strictly in memory for your session without publishing raw file bytes.",
              },
              {
                title: "Statutory citations",
                desc: "Every finding cites specific statutory sections and flags unverified references automatically.",
              },
              {
                title: "Human counsel",
                desc: "AI memoranda support preparation and negotiation; qualified enrolled advocates should review instruments prior to execution.",
              },
              {
                title: "Jurisdiction-aware",
                desc: "Dedicated statutory coverage across Bangladesh, the United States, and the European Union.",
              },
            ].map((item) => (
              <div key={item.title} className="py-5 sm:py-0 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-2">
                <h3 className="text-lg font-normal text-[#101E33]">{item.title}</h3>
                <p className="text-sm text-[#5C5A52] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: TWO-PATHWAY CLOSING CTA */}
      <section className="py-[clamp(72px,10vw,144px)] bg-[#F6F1E7]">
        <div className="max-w-[1440px] mx-auto px-[clamp(20px,5vw,72px)] space-y-12">
          <div className="space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5F6224]">
              Next step
            </span>
            <h2 className="text-[clamp(36px,5vw,68px)] font-light text-[#101E33] leading-[1.04]">
              Begin your review.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#D8D0BF] border-y border-[#D8D0BF]">
            <div className="py-8 md:pr-10 space-y-5">
              <span className="font-mono text-xs text-[#5F6224]">Pathway 01</span>
              <h3 className="text-2xl sm:text-3xl font-light text-[#101E33]">
                Begin with the contract
              </h3>
              <p className="text-sm text-[#5C5A52] leading-relaxed max-w-md">
                Upload or paste an agreement to receive clause-level statutory risk findings and a formal memorandum.
              </p>
              <Link
                href="/analyze"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[4px] bg-[#E85D1F] hover:bg-[#C94E18] text-white text-sm font-semibold editorial-transition"
              >
                <span>Analyze an agreement</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>

            <div className="py-8 md:pl-10 space-y-5">
              <span className="font-mono text-xs text-[#5F6224]">Pathway 02</span>
              <h3 className="text-2xl sm:text-3xl font-light text-[#101E33]">
                Continue with counsel
              </h3>
              <p className="text-sm text-[#5C5A52] leading-relaxed max-w-md">
                Browse regional law firms and barristers aligned with your governing jurisdiction and request consultation.
              </p>
              <Link
                href="/lawyers"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[4px] border border-[#101E33] text-[#101E33] hover:bg-[#101E33] hover:text-[#F6F1E7] text-sm font-medium editorial-transition"
              >
                <span>Browse regional law firms</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>

          <p className="text-xs text-[#5C5A52] max-w-2xl">
            Confidential workspace. Statutory analyses and institutional memoranda are designed to support contract review and should be verified by qualified legal counsel before execution.
          </p>
        </div>
      </section>
    </div>
  );
}
