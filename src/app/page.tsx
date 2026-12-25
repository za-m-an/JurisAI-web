import React from "react";
import { IMAGES } from "@/lib/images";
import Link from "next/link";
import {
  FeaturedMemorandaCarousel,
  JurisdictionCounselDiscovery,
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
      title: "Statutory Research & Drafting",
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
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)] relative z-10">
          <div className="flex items-center gap-3 mb-5 animate-rise">
            <span className="w-6 h-[1.5px] bg-[var(--olive)]" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--olive)] font-medium">
              Bangladesh · United States · European Union
            </span>
          </div>

          <h1 className="text-[clamp(42px,6.5vw,92px)] font-light text-[var(--text)] leading-[1.02] tracking-[-0.02em] max-w-5xl mb-10 sm:mb-12 animate-rise">
            Understand a contract before you sign it.
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-7">
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-[1.6]">
                Juris AI is a plain, private workspace for contracts. Upload an agreement,
                see risky clauses explained in clear language with the law they relate to,
                ask follow-up questions, and find a law firm when you need a human lawyer.
                It covers Bangladesh, the United States, and the European Union.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link href="/analyze" className="cta-primary">Analyze a document</Link>
                <Link href="/chat" className="cta-secondary" style={{ borderColor: "var(--jade)", color: "var(--text)" }}>Ask Legal Copilot</Link>
                <Link href="#sample" className="cta-secondary">See a sample first</Link>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/lawyers" className="cta-secondary">Law Firms</Link>
                <Link href="/dashboard" className="cta-secondary">Chambers</Link>
              </div>
              <ul aria-label="Jobs it does for you" className="space-y-2 text-[19px] text-[var(--text-secondary)]">
                <li>Check a contract clause by clause</li>
                <li>Explain the law behind a finding</li>
                <li>Prepare questions for a human lawyer</li>
              </ul>
              <div className="pt-5 border-t border-[var(--line)] grid grid-cols-2 gap-6 text-sm text-[var(--text-secondary)]">
                <div>
                  <span className="block text-xs font-medium uppercase tracking-[0.14em] text-[var(--olive)] mb-1">
                    Jurisdictions
                  </span>
                  <span>BD · US · EU statutory codes</span>
                </div>
                <div>
                  <span className="block text-xs font-medium uppercase tracking-[0.14em] text-[var(--olive)] mb-1">
                    Output
                  </span>
                  <span>Formal letterhead PDF memorandum</span>
                </div>
              </div>
            </div>

            {/* Real memorandum screenshot */}
            <figure className="lg:col-span-7">
              <div className="border border-[var(--line-strong)] rounded-[2px] overflow-hidden shadow-[0_18px_46px_var(--shadow)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={IMAGES.memorandum} alt="Screenshot of a Juris AI formal legal memorandum with clause-level statutory findings" className="w-full h-auto block" />
              </div>
              <div className="flex gap-3 mt-4"><span className="cta-primary !min-h-[52px] !px-5 !text-[18px]">Memorandum</span><Link href="/chat" className="cta-secondary !min-h-[52px] !px-5 !text-[18px]">Copilot</Link></div><figcaption className="mt-3 text-[18px] text-[var(--text-muted)]">
                Actual Juris AI output, formal memorandum from a sample Bangladesh analysis, with clause findings and statutory citations.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* PLAIN FEATURES, INFORMATION FIRST */}
      <section aria-label="What you can do" className="border-b border-[var(--line)] py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)]">
          <h2 className="section-title mb-3">What this website does</h2>
          <p className="text-[20px] text-[var(--text-secondary)] max-w-3xl mb-10">Two main tools, then human help. Start with whichever matches your problem.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/chat" className="feature-card feature-card-primary block">
              <p className="text-[18px] font-semibold text-[var(--brass)]">1. Copilot</p>
              <h3 className="text-[30px] font-medium mt-3">Ask a legal question</h3>
              <p className="text-[20px] text-[var(--text-secondary)] mt-3">Chat in plain language. Get an answer with the relevant law named, so you can check it.</p>
              <span className="cta-primary mt-7">Open Copilot</span>
            </Link>
            <Link href="/analyze" className="feature-card feature-card-primary block">
              <p className="text-[18px] font-semibold text-[var(--brass)]">2. Document Analyzer</p>
              <h3 className="text-[30px] font-medium mt-3">Check a contract</h3>
              <p className="text-[20px] text-[var(--text-secondary)] mt-3">Upload or paste an agreement. See each risky clause, why it matters, and a clearer wording.</p>
              <span className="cta-primary mt-7">Analyze a document</span>
            </Link>
            <Link href="/lawyers" className="feature-card block">
              <p className="text-[18px] font-semibold text-[var(--sage)]">3. Law Firms</p>
              <h3 className="text-[28px] font-medium mt-3">Find a human lawyer</h3>
              <p className="text-[20px] text-[var(--text-secondary)] mt-3">Browse chambers by country and practice area when AI information is not enough.</p>
              <span className="cta-secondary mt-7">Browse Law Firms</span>
            </Link>
            <Link href="/dashboard" className="feature-card block">
              <p className="text-[18px] font-semibold text-[var(--sage)]">4. Chambers</p>
              <h3 className="text-[28px] font-medium mt-3">Your simple dashboard</h3>
              <p className="text-[20px] text-[var(--text-secondary)] mt-3">After login, one calm page: your recent work, your allowance, and the next step.</p>
              <span className="cta-secondary mt-7">Open Chambers</span>
            </Link>
          </div>
        </div>
      </section>

      {/* PUBLIC SAMPLE, READABLE TEXT, NO LOGIN NEEDED */}
      <section id="sample" aria-label="Sample analysis" className="border-b border-[var(--line)] py-14 sm:py-16 bg-[var(--surface)]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <p className="text-[18px] font-semibold text-[var(--brass)]">Sample, no login needed</p>
          <h2 className="section-title mt-3">See the kind of answer you get</h2>
          <div className="feature-card mt-8">
            <p className="text-[18px] text-[var(--text-muted)]">Sample clause</p>
            <p className="text-[21px] mt-2">A distributor must not compete anywhere in Bangladesh for five years after the agreement ends.</p>
            <div className="mt-7 border-l-4 pl-5" style={{ borderColor: "var(--risk)" }}>
              <p className="text-[19px] font-semibold" style={{ color: "var(--risk)" }}>Finding: this may be too broad</p>
              <p className="text-[20px] text-[var(--text-secondary)] mt-2">Juris AI would flag the length, the whole-country scope, and the law to check, then suggest a narrower clause for a lawyer to review. This is a sample explanation, not legal advice.</p>
            </div>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="/analyze" className="cta-primary">Check my contract</Link>
              <Link href="/chat" className="cta-secondary">Ask Copilot about it</Link>
            </div>
          </div>
        </div>
      </section>

      {/* WORKFLOW BAND */}
      <section className="bg-[var(--bg-deep)] text-[var(--text)] py-16 sm:py-20 lg:py-24 border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)] space-y-10">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[var(--olive)]" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--olive)]">
                From instrument to counsel
              </span>
            </div>
            <h2 className="text-[clamp(28px,4vw,48px)] font-normal text-[var(--text)] leading-[1.08]">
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
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">{step.desc}</p>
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
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--olive)]">
                Counsel principle
              </span>
            </div>
            <p className="text-[clamp(24px,3.4vw,42px)] font-normal text-[var(--text)] leading-[1.18] tracking-[-0.02em]">
              Statutory analysis should clarify legal exposure with explicit citations, while keeping qualified human counsel at the center of every final signature.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="divide-y divide-[var(--line)]">
              <div className="py-5 first:pt-0">
                <span className="block text-3xl font-normal text-[var(--text)] tabular-nums">3</span>
                <p className="text-sm font-medium text-[var(--text)] mt-1">Governing jurisdictions</p>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Bangladesh, United States, and European Union statutory coverage.</p>
              </div>
              <div className="py-5">
                <span className="block text-xl font-normal text-[var(--text)]">Clause-by-clause</span>
                <p className="text-sm font-medium text-[var(--text)] mt-1">Structured risk findings</p>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Each flagged issue paired with clause reference, severity label, and suggested redraft.</p>
              </div>
            </div>


            <div className="divide-y divide-[var(--line)]">
              <div className="py-5 first:pt-0">
                <span className="block text-xl font-normal text-[var(--text)]">Statutory citations</span>
                <p className="text-sm font-medium text-[var(--text)] mt-1">Code-referenced output</p>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Findings reference applicable Acts and sections for counsel verification.</p>
              </div>
              <div className="py-5">
                <span className="block text-xl font-normal text-[var(--text)]">Regional counsel</span>
                <p className="text-sm font-medium text-[var(--text)] mt-1">Jurisdiction directory</p>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Browse regional chambers aligned to your contract jurisdiction.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JURISDICTION & COUNSEL DISCOVERY */}
      <JurisdictionCounselDiscovery />

      {/* GOVERNANCE, CONFIDENTIALITY & HUMAN COUNSEL */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[var(--surface-raised)] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)] space-y-8">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-[var(--olive)]" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--olive)] font-medium">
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
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Questions" className="py-14 sm:py-16 border-b border-[var(--line)]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <h2 className="section-title mb-8">Plain answers</h2>
          <div className="space-y-4">
            {[
              ["Is Juris AI a lawyer?", "No. It gives legal information and issue spotting. A qualified lawyer should review before you sign."],
              ["Do I need an account to look?", "No. Read the sample on this page first. Sign in only when you want to analyze your own document or chat."],
              ["Which countries are covered?", "Bangladesh, the United States, and the European Union."],
              ["What should I do first?", "If you have a contract, use Analyzer. If you have a question, use Copilot. If you need a person, browse Law Firms."],
            ].map(([q,a]) => (
              <details key={q} className="feature-card !p-6">
                <summary className="text-[21px] font-medium cursor-pointer min-h-[52px] flex items-center">{q}</summary>
                <p className="text-[20px] text-[var(--text-secondary)] mt-3">{a}</p>
              </details>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 mt-10">
            <Link href="/analyze" className="cta-primary">Analyze a document</Link>
            <Link href="/chat" className="cta-secondary">Ask Legal Copilot</Link>
          </div>
        </div>
      </section>
      {/* TWO-PATHWAY CLOSING CTA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[var(--bg)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[clamp(24px,4vw,64px)] space-y-10">
          <div className="space-y-2">
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--olive)]">
              Next step
            </span>
            <h2 className="text-[clamp(32px,4.5vw,56px)] font-normal text-[var(--text)] leading-[1.06]">
              Begin your review.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--line)] border-y border-[var(--line)]">
            <div className="py-8 md:pr-10 space-y-5">
              <span className="font-mono text-xs text-[var(--olive)]">Pathway 01</span>
              <h3 className="text-2xl font-normal text-[var(--text)]">
                Begin with the contract
              </h3>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-md">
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
              <h3 className="text-2xl font-normal text-[var(--text)]">
                Continue with counsel
              </h3>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-md">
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
