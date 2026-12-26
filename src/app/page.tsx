/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import { JurisdictionCounselDiscovery } from "@/components/home-editorial-sections";
import { MarkMedallion } from "@/components/marks";
const steps=[["Bring the agreement","Upload a PDF or Word file, or paste the text."],["Choose the law","Pick the country whose law should be checked."],["Read the findings","See risky clauses, clear reasons, and citations."],["Decide with a human","Use Copilot for questions, then consult a lawyer."]];
const faqs=[["Is Juris AI a law firm?","No. It gives legal information and contract analysis help. A qualified lawyer should review important decisions."],["Can I see a sample before signing in?","Yes. The sample finding on this page is open to everyone, with no account needed."],["What documents can I check?","Contracts and agreements in PDF, Word, or plain text."],["What does Copilot do?","It answers legal questions in plain words and names the law behind the answer, so you can check it."]];
export default function LandingPage(){
 return <div className="bg-[var(--bg)] text-[var(--text)]">
  <section className="border-b border-[var(--line)]">
   <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-10 lg:py-16">
    <div className="min-w-0">
     <p className="text-[15px] font-semibold text-[var(--brass)]">Contract analysis for Bangladesh practice</p>
     <h1 className="mt-4 max-w-[620px] text-[clamp(36px,5vw,58px)] font-light leading-[1.08]">Know what you are signing, before you sign it.</h1>
     <p className="mt-5 max-w-[580px] text-[17px] leading-relaxed text-[var(--text-secondary)]">Juris AI checks contracts clause by clause, explains risk in plain words, shows the law behind each finding, and helps you prepare for a human lawyer.</p>
     <div className="mt-7 flex flex-wrap gap-3"><Link href="/analyze" className="cta-primary">Analyze a document</Link><Link href="/chat" className="cta-secondary">Ask Legal Copilot</Link></div>
     <Link href="#sample" className="mt-3 inline-flex min-h-[48px] items-center text-[16px] font-medium text-[var(--brass)] hover:underline">See a sample first</Link>
     <ul className="mt-4 grid gap-2 text-[16px] text-[var(--text-secondary)]"><li>✓ &nbsp;Check a contract clause by clause</li><li>✓ &nbsp;Explain the law behind a finding</li><li>✓ &nbsp;Prepare questions for a human lawyer</li></ul>
    </div>
    <figure className="min-w-0">
     {/* eslint-disable-next-line @next/next/no-img-element */}
     <img src="/hero/memorandum.svg" alt="Illustrated Juris AI memorandum with a clause risk finding and citation" className="relative z-[1] block h-auto w-full rounded-[16px]"/>
     <figcaption className="mt-3 text-[15px] text-[var(--text-muted)]">A clear memorandum, with findings you can actually read.</figcaption>
    </figure>
   </div>
  </section>
  <section aria-label="What you can do" className="border-b border-[var(--line)]">
   <div className="mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
    <h2 className="section-title">Two main tools. Then human help.</h2>
    <p className="mt-3 max-w-[680px] text-[17px] text-[var(--text-secondary)]">Start with whichever matches your problem.</p>
    <div className="mt-8 grid gap-5 md:grid-cols-2">
     <Link href="/analyze" className="feature-card feature-card-primary block"><MarkMedallion kind="analyzer" className="mb-4 h-14 w-14" /><p className="text-[15px] font-semibold text-[var(--brass)]">Document Analyzer</p><h3 className="mt-2 text-[24px] font-medium">Check a contract</h3><p className="mt-2 text-[16px] text-[var(--text-secondary)]">Upload or paste an agreement. See each risky clause, why it matters, and clearer wording.</p><span className="cta-primary mt-6">Analyze a document</span></Link>
     <Link href="/chat" className="feature-card feature-card-primary block"><MarkMedallion kind="copilot" className="mb-4 h-14 w-14" /><p className="text-[15px] font-semibold text-[var(--brass)]">Legal Copilot</p><h3 className="mt-2 text-[24px] font-medium">Ask a legal question</h3><p className="mt-2 text-[16px] text-[var(--text-secondary)]">Chat in plain language. Get an answer with the relevant law named, so you can check it.</p><span className="cta-secondary mt-6">Ask Copilot</span></Link>
     <Link href="/lawyers" className="feature-card block"><h3 className="text-[21px] font-medium">Law Firms</h3><p className="mt-2 text-[16px] text-[var(--text-secondary)]">Browse firms and chambers when AI information is not enough.</p><p className="mt-2 text-[15px] text-[var(--text-muted)]">Sign in required to browse the directory.</p><span className="mt-4 inline-flex min-h-[48px] items-center font-medium text-[var(--brass)]">Browse Law Firms</span></Link>
     <Link href="/dashboard" className="feature-card block"><h3 className="text-[21px] font-medium">Chambers</h3><p className="mt-2 text-[16px] text-[var(--text-secondary)]">After login, one calm dashboard with recent work and your next step.</p><span className="mt-4 inline-flex min-h-[48px] items-center font-medium text-[var(--brass)]">Open Chambers</span></Link>
    </div>
    <div className="mt-8 grid gap-5 md:grid-cols-2">
     <figure className="app-card min-w-0">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/hero/copilot.svg" alt="Illustrated Legal Copilot conversation with a citation" className="block h-auto w-full rounded-[14px]"/><figcaption className="mt-3 text-[15px] text-[var(--text-muted)]">Copilot answers with citations.</figcaption></figure>
     <figure className="app-card min-w-0">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/hero/chambers.svg" alt="Illustrated chambers building" className="block h-auto w-full rounded-[14px]"/><figcaption className="mt-3 text-[15px] text-[var(--text-muted)]">Human counsel, when you need it.</figcaption></figure>
    </div>
   </div>
  </section>
  <section id="sample" aria-label="Sample analysis" className="border-b border-[var(--line)] bg-[var(--surface)]">
   <div className="mx-auto w-full max-w-[980px] px-4 py-12 sm:px-6 lg:py-16">
    <p className="text-[15px] font-semibold text-[var(--brass)]">Sample, no login needed</p>
    <h2 className="section-title mt-2">See the kind of answer you get</h2>
    <div className="feature-card mt-7">
     <p className="text-[15px] font-semibold text-[var(--text-muted)]">Sample clause</p>
     <p className="mt-2 text-[19px] leading-relaxed">A distributor must not compete anywhere in Bangladesh for five years after the agreement ends.</p>
     <div className="mt-6 rounded-[14px] border border-[var(--risk)] bg-[var(--risk-high-bg)] p-5">
      <p className="text-[17px] font-semibold text-[var(--risk-high-text)]">Finding: this may be too broad</p>
      <p className="mt-2 text-[16px] text-[var(--text-secondary)]">Juris AI would flag the length, the whole country scope, and Contract Act 1872 section 27 to check, then suggest a narrower clause for a lawyer to review. This sample is an illustration, not legal advice.</p>
     </div>
     <div className="mt-6 flex flex-wrap gap-3"><Link href="/analyze" className="cta-primary">Check my contract</Link><Link href="/chat" className="cta-secondary">Ask Copilot about it</Link></div>
    </div>
   </div>
  </section>
  <section aria-label="How it works" className="border-b border-[var(--line)]">
   <div className="mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
    <h2 className="section-title">How it works</h2>
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
     {steps.map(([title,desc],i)=><div key={title} className="app-card min-w-0"><span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-[var(--brass)] text-[17px] font-semibold text-[var(--brass-text)]">{i+1}</span><h3 className="mt-4 text-[19px] font-medium">{title}</h3><p className="mt-2 text-[16px] text-[var(--text-secondary)]">{desc}</p></div>)}
    </div>
   </div>
  </section>
  <JurisdictionCounselDiscovery/>
  <section aria-label="Trust" className="border-b border-[var(--line)] bg-[var(--surface)]">
   <div className="mx-auto grid w-full max-w-[1280px] gap-5 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-10 lg:py-16">
    {[["Your documents stay yours","Work inside your private account. Nothing is published from your workspace."],["Findings show sources","Each finding names the law it relates to, so you can verify it."],["Honest about limits","Juris AI is information help, not a lawyer. Important decisions need qualified counsel."]].map(([t,d])=><div key={t} className="app-card min-w-0"><h3 className="text-[19px] font-medium">{t}</h3><p className="mt-2 text-[16px] text-[var(--text-secondary)]">{d}</p></div>)}
   </div>
  </section>
  <section aria-label="Questions" className="border-b border-[var(--line)]">
   <div className="mx-auto w-full max-w-[980px] px-4 py-12 sm:px-6 lg:py-16">
    <h2 className="section-title">Plain answers</h2>
    <div className="mt-7 grid gap-4">{faqs.map(([q,a])=><details key={q} className="app-card min-w-0"><summary className="cursor-pointer text-[17px] font-medium">{q}</summary><p className="mt-3 text-[16px] text-[var(--text-secondary)]">{a}</p></details>)}</div>
   </div>
  </section>
  <section className="bg-[var(--bg-deep)]">
   <div className="mx-auto w-full max-w-[980px] px-4 py-14 text-center sm:px-6 lg:py-20">
    <h2 className="text-[clamp(30px,4vw,44px)] font-light leading-tight">Bring the contract. Leave with a plan.</h2>
    <div className="mt-7 flex flex-wrap justify-center gap-3"><Link href="/analyze" className="cta-primary">Analyze a document</Link><Link href="/chat" className="cta-secondary">Ask Legal Copilot</Link></div>
   </div>
  </section>
 </div>;
}
