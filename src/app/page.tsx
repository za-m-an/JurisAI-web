import React from "react";
import { IMAGES } from "@/lib/images";
import Link from "next/link";
import {
  FeaturedMemorandaCarousel,
  JurisdictionCounselDiscovery,
  ProofMarqueeBand,
} from "@/components/home-editorial-sections";

export default function LandingPage() {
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
      title: "Review statutory clause audit",
      desc: "Inspect clause-by-clause risk findings, statutory citations, and suggested replacement drafting.",
    },
    {
      num: "04",
      title: "Continue into Copilot or counsel",
      desc: "Expand any memorandum into strategic Copilot review or consult regional advocates.",
    },
  ];

  const practiceCards = [
    {
      num: "01",
      label: "Document Analyzer",
      title: "Statutory Clause Audit",
      desc: "Upload or paste contracts, select governing jurisdiction, and review clause-level risk findings and formal letterhead memoranda.",
      href: "/analyze",
    },
    {
      num: "02",
      label: "Legal Copilot",
      title: "Strategic Case Counsel",
      desc: "Expand analysis reports into a private consultation workspace for negotiation strategy, statutory remedies, and drafting options.",
      href: "/chat",
    },
    {
      num: "03",
      label: "Regional Law Firms",
      title: "Regional Counsel Directory",
      desc: "Browse law firms and chambers by jurisdiction and practice area to prepare for qualified human counsel review.",
      href: "/lawyers",
    },
  ];

  return (
    <div className="bg-[var(--bg)] text-[var(--text)]">
      {/* HERO WITH INSET STATUTORY REPORT PROOF ARTIFACT */}
      <section className="relative overflow-hidden border-b border-[var(--line)] py-12 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="chapter-outline text-[clamp(72px,15vw,200px)] font-light uppercase absolute -top-2 right-[4vw] opacity-60"
        >
          JURIS
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)] relative z-10">
          <div className="flex items-center gap-3 mb-5 animate-rise">
            <span className="w-6 h-[1.5px] bg-[var(--olive)]" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--olive)] font-medium">
              Bangladesh · United States · European Union
            </span>
          </div>

          <h1 className="text-[clamp(42px,6.5vw,92px)] font-light text-[var(--text)] leading-[1.02] tracking-[-0.02em] max-w-5xl mb-10 sm:mb-12 animate-rise">
            Authoritative legal counsel for every contract you sign.
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-7">
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-[1.6]">
                Juris AI examines commercial agreements against statutory codes,
                flags potentially unenforceable clauses, structures formal legal
                memoranda, and helps you prepare for review with regional advocates.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-[2px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] text-sm font-semibold editorial-transition"
                >
                  <span>Get Started</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>

                <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--text-muted)]">
                  Statutory &amp; precedent grounded
                </span>
              </div>

              <div className="pt-5 border-t border-[var(--line)] grid grid-cols-2 gap-6 text-xs text-[var(--text-secondary)]">
                <div>
                  <span className="block text-xs font-medium uppercase tracking-[0.24em] text-[var(--olive)] mb-1">
                    Jurisdictions
                  </span>
                  <span>BD · US · EU statutory codes</span>
                </div>
                <div>
                  <span className="block text-xs font-medium uppercase tracking-[0.24em] text-[var(--olive)] mb-1">
                    Output
                  </span>
                  <span>Formal letterhead PDF memorandum</span>
                </div>
              </div>
            </div>

            {/* Inset Sharp Statutory Report Card */}
            <div className="lg:col-span-7">
              <div className="bg-[var(--bg-deep)] border border-[var(--line)] p-4 sm:p-6 rounded-[2px]">
                <div className="bg-[var(--surface)] border border-[var(--line-strong)] rounded-[2px] overflow-hidden shadow-[0_18px_46px_var(--shadow)]">
                  <div className="px-5 py-3.5 border-b border-[var(--line)] bg-[var(--surface-raised)] flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                      SAMPLE REF: JRS-2026-8F4A2C
                    </span>
                    <span className="text-xs font-medium uppercase tracking-[0.24em] px-2.5 py-0.5 rounded-[2px] bg-[var(--surface-selected)] text-[var(--text)] border border-[var(--line-strong)]">
                      BD Governing Law
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 space-y-4">
                    <div>
                      <h2 className="text-lg sm:text-xl font-normal text-[var(--text)] tracking-tight">
                        Commercial Supply &amp; Distribution Agreement
                      </h2>
                      <p className="text-xs text-[var(--text-muted)] mt-1 font-mono tabular-nums">
                        Sample analysis · 3 statutory risk vectors · Formal letterhead ready
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="p-4 rounded-[2px] border border-[var(--line)] bg-[var(--surface-raised)]">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-medium text-[var(--text)] font-mono">
                            Clause 3.1 — Post-Termination Restraint
                          </span>
                          <span className="text-xs font-medium uppercase tracking-[0.24em] px-2.5 py-0.5 rounded-[2px] bg-[var(--risk-high-bg)] text-[var(--risk-high-text)] border border-[var(--risk-high-text)]/25 font-semibold">
                            High risk
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                          Potentially void under Section 27 of the Contract Act 1872; post-termination
                          territorial trade bans are generally unenforceable unless tied to goodwill sale.
                        </p>
                      </div>

                      <div className="p-4 rounded-[2px] border border-[var(--line)] bg-[var(--surface-raised)]">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-medium text-[var(--text)] font-mono">
                            Clause 2.3 — Stipulated Penalty Interest
                          </span>
                          <span className="text-xs font-medium uppercase tracking-[0.24em] px-2.5 py-0.5 rounded-[2px] bg-[var(--risk-moderate-bg)] text-[var(--risk-moderate-text)] border border-[var(--risk-moderate-text)]/25 font-semibold">
                            Moderate
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                          Subject to reasonable compensation limits under Section 74;
                          punitive forfeiture clauses are subject to judicial reduction.
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-[var(--verified-text)] font-medium">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        Citation-linked statutory analysis
                      </span>
                      <span className="font-mono text-[var(--text-secondary)]">Institutional PDF export</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROOF MARQUEE WITH PAUSE CONTROL */}
      <ProofMarqueeBand />

      {/* EDITORIAL IMAGE STRIP */}
      <section aria-label="Juris AI in practice" className="border-b border-[var(--line)]">
        <div className="grid grid-cols-1 sm:grid-cols-3">
          {[
            { src: IMAGES.analyzer, alt: "Contract document under review on a navy desk", label: "Document Analyzer", href: "/analyze" },
            { src: IMAGES.chambers, alt: "Quiet law chambers interior at dusk", label: "Legal Copilot", href: "/chat" },
            { src: IMAGES.counsel, alt: "Courthouse colonnade in golden light", label: "Law Firms & Chambers", href: "/lawyers" },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="group relative block overflow-hidden border-b sm:border-b-0 sm:border-r last:border-r-0 border-[var(--line)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt={item.alt} loading="lazy" className="h-56 sm:h-64 lg:h-80 w-full object-cover editorial-transition group-hover:scale-[1.03]" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-[var(--overlay)] px-5 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--text)]">
                {item.label}
                <span aria-hidden="true" className="text-[var(--olive)]">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* WORKFLOW BAND */}
      <section className="bg-[var(--bg-deep)] text-[var(--text)] py-16 sm:py-20 lg:py-24 border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)] space-y-10">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[var(--olive)]" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--olive)]">
                From instrument to counsel
              </span>
            </div>
            <h2 className="text-[clamp(28px,4vw,48px)] font-light text-[var(--text)] leading-[1.08]">
              Four measured steps from draft agreement to formal memorandum.
            </h2>
          </div>

          <div className="h-[1px] w-full bg-[var(--olive)]/40" aria-hidden="true" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[var(--line)]">
            {workflowSteps.map((step) => (
              <div key={step.num} className="py-5 md:py-0 md:px-6 first:md:pl-0 last:md:pr-0 space-y-3">
                <span className="font-mono text-xs text-[var(--olive)] tracking-[0.16em]">
                  {step.num}
                </span>
                <h3 className="text-lg font-normal text-[var(--text)]">{step.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED SAMPLE MEMORANDA CAROUSEL */}
      <FeaturedMemorandaCarousel />

      {/* COUNSEL PRINCIPLE & PROOF ARTIFACT */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[var(--surface-raised)] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)] space-y-14">
          <div className="max-w-4xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1.5px] bg-[var(--olive)]" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--olive)]">
                Counsel principle
              </span>
            </div>
            <p className="text-[clamp(24px,3.4vw,42px)] font-light text-[var(--text)] leading-[1.18] tracking-[-0.02em]">
              Statutory analysis should clarify legal exposure with explicit citations, while keeping qualified human counsel at the center of every final signature.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 divide-y divide-[var(--line)]">
              <div className="py-5 first:pt-0">
                <span className="block text-3xl font-light text-[var(--text)] tabular-nums">3</span>
                <p className="text-sm font-medium text-[var(--text)] mt-1">Governing jurisdictions</p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">Bangladesh, United States, and European Union statutory coverage.</p>
              </div>
              <div className="py-5">
                <span className="block text-xl font-light text-[var(--text)]">Clause-by-clause</span>
                <p className="text-sm font-medium text-[var(--text)] mt-1">Structured risk findings</p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">Each flagged issue paired with clause reference, severity label, and suggested redraft.</p>
              </div>
            </div>

            <div className="lg:col-span-4 order-first lg:order-none">
              <div className="bg-[var(--surface)] border border-[var(--line-strong)] p-6 rounded-[2px] space-y-4">
                <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--olive)]">
                  Memorandum structure
                </span>
                <h3 className="text-xl font-normal text-[var(--text)]">
                  Formal Legal Memorandum
                </h3>
                <ul className="space-y-2.5 text-xs text-[var(--text-secondary)] font-mono">
                  <li className="pb-2 border-b border-[var(--line)]">01 · Executive Legal Opinion</li>
                  <li className="pb-2 border-b border-[var(--line)]">02 · Statutory Risk Summary Table</li>
                  <li className="pb-2 border-b border-[var(--line)]">03 · Controlling Statutory Authorities</li>
                  <li className="pb-2 border-b border-[var(--line)]">04 · Cross-Jurisdiction Comparison</li>
                  <li>05 · Recommended Replacement Drafting</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-4 divide-y divide-[var(--line)]">
              <div className="py-5 first:pt-0">
                <span className="block text-xl font-light text-[var(--text)]">Statutory citations</span>
                <p className="text-sm font-medium text-[var(--text)] mt-1">Code-referenced output</p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">Findings reference applicable Acts and sections for counsel verification.</p>
              </div>
              <div className="py-5">
                <span className="block text-xl font-light text-[var(--text)]">Regional counsel</span>
                <p className="text-sm font-medium text-[var(--text)] mt-1">Jurisdiction directory</p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">Browse regional chambers aligned to your contract jurisdiction.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JURISDICTION & COUNSEL DISCOVERY */}
      <JurisdictionCounselDiscovery />

      {/* SINGLE NON-DUPLICATED PRACTICE CARDS SECTION */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[var(--bg)] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)]">
          <div className="mb-8 space-y-2">
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--olive)]">
              Workspace pillars
            </span>
            <h2 className="text-[clamp(34px,5.5vw,68px)] font-light text-[var(--text)] leading-[0.98] tracking-[-0.03em]">
              Practice
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {practiceCards.map((card) => (
              <Link
                key={card.num}
                href={card.href}
                className="group bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--line-strong)] rounded-[2px] p-6 sm:p-7 flex flex-col justify-between min-h-[250px] editorial-transition"
              >
                <div className="space-y-3">
                  <span className="font-mono text-xs text-[var(--olive)] tracking-[0.14em]">
                    {card.num} · {card.label}
                  </span>
                  <h3 className="text-xl font-normal text-[var(--text)]">{card.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{card.desc}</p>
                </div>
                <div className="pt-5 mt-5 flex items-center justify-between border-t border-[var(--line)]">
                  <span className="text-xs font-medium text-[var(--olive)]">Open workspace</span>
                  <span className="w-11 h-11 rounded-[2px] border border-[var(--line-strong)] bg-[var(--surface-raised)] group-hover:bg-[var(--surface-selected)] text-[var(--text)] flex items-center justify-center editorial-transition">
                    <svg className="w-4 h-4 group-hover:translate-x-0.5 editorial-transition" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GOVERNANCE, CONFIDENTIALITY & HUMAN COUNSEL */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[var(--surface-raised)] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)] space-y-8">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-[var(--olive)]" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--olive)] font-medium">
              Governance &amp; confidentiality
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--line)]">
            {[
              {
                title: "Private workspace",
                desc: "Uploaded and pasted contracts are analyzed for your authenticated workspace session without publishing raw file contents.",
              },
              {
                title: "Statutory references",
                desc: "Outputs map flagged clauses to relevant statutory provisions so counsel can check primary legal sources efficiently.",
              },
              {
                title: "Human counsel required",
                desc: "AI memoranda support preparation and issue-spotting; qualified enrolled advocates should review instruments prior to execution.",
              },
              {
                title: "Jurisdiction-aware",
                desc: "Dedicated statutory review options across Bangladesh, the United States, and the European Union.",
              },
            ].map((item) => (
              <div key={item.title} className="py-5 sm:py-0 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-2">
                <h3 className="text-base font-medium text-[var(--text)]">{item.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DHAKA / SCALES EDITORIAL BAND */}
      <section aria-label="Juris AI across jurisdictions" className="grid grid-cols-1 md:grid-cols-2 border-b border-[var(--line)]">
        <figure className="relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMAGES.dhaka} alt="Dhaka skyline at dusk through law office windows" loading="lazy" className="h-64 md:h-96 w-full object-cover" />
          <figcaption className="absolute bottom-0 inset-x-0 bg-[var(--overlay)] px-5 py-4 text-[11px] font-medium uppercase tracking-[0.24em]">Dhaka · Bangladesh</figcaption>
        </figure>
        <figure className="relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMAGES.scales} alt="Brass scales of justice on a navy surface" loading="lazy" className="h-64 md:h-96 w-full object-cover" />
          <figcaption className="absolute bottom-0 inset-x-0 bg-[var(--overlay)] px-5 py-4 text-[11px] font-medium uppercase tracking-[0.24em]">Statutory balance · BD / US / EU</figcaption>
        </figure>
      </section>

      {/* TWO-PATHWAY CLOSING CTA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[var(--bg)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)] space-y-10">
          <div className="space-y-2">
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--olive)]">
              Next step
            </span>
            <h2 className="text-[clamp(32px,4.5vw,56px)] font-light text-[var(--text)] leading-[1.06]">
              Begin your review.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--line)] border-y border-[var(--line)]">
            <div className="py-8 md:pr-10 space-y-5">
              <span className="font-mono text-xs text-[var(--olive)]">Pathway 01</span>
              <h3 className="text-2xl font-light text-[var(--text)]">
                Begin with the contract
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-md">
                Upload or paste an agreement to receive clause-level statutory risk findings and a formal memorandum.
              </p>
              <Link
                href="/analyze"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[2px] bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] text-sm font-semibold editorial-transition"
              >
                <span>Analyze an agreement</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>

            <div className="py-8 md:pl-10 space-y-5">
              <span className="font-mono text-xs text-[var(--olive)]">Pathway 02</span>
              <h3 className="text-2xl font-light text-[var(--text)]">
                Continue with counsel
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-md">
                Browse the regional law-firm directory aligned with your governing jurisdiction and request consultation.
              </p>
              <Link
                href="/lawyers"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[2px] border border-[var(--line-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--text)] text-sm font-medium editorial-transition"
              >
                <span>Browse regional law firms</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>

          <p className="text-xs text-[var(--text-muted)] max-w-2xl">
            Private workspace. Statutory analyses and institutional memoranda are informational aids and must be reviewed by qualified legal counsel before execution.
          </p>
        </div>
      </section>
    </div>
  );
}
