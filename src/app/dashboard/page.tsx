"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import LoadingScreen from "@/components/loading-screen";

interface UserInfo {
  id: string;
  fullName: string;
  email: string;
  role: string;
  region: "BD" | "US" | "EU";
  subscriptionTier: string;
}

interface QuotaInfo {
  analysesUsedThisMonth: number;
  analysesLimitPerMonth: number;
  chatUsedToday: number;
  chatLimitPerDay: number;
  mattersCount: number;
}

interface AnalysisSummary {
  id: string;
  referenceCode: string;
  docName: string;
  status: "processing" | "done" | "failed";
  jurisdictions: string[];
  briefSummary: string | null;
  risksCount: number;
  hasReport: boolean;
  createdAt: string;
}

interface ConversationItem {
  id: string;
  title: string;
  updatedAt: string;
}

export default function HomeWorkspacePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [quota, setQuota] = useState<QuotaInfo | null>(null);
  const [analyses, setAnalyses] = useState<AnalysisSummary[]>([]);
  const [conversations, setConversations] = useState<ConversationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function loadData() {
      try {
        const meRes = await fetch("/api/auth/me");
        if (!meRes.ok) {
          router.replace("/login");
          return;
        }
        const meData = await meRes.json();
        if (!active) return;
        setUser(meData.user);
        setQuota(meData.quota);

        const [anRes, convRes] = await Promise.all([
          fetch("/api/analyses"),
          fetch("/api/conversations"),
        ]);
        if (anRes.ok && active) {
          const anData = await anRes.json();
          setAnalyses(anData.analyses || []);
        }
        if (convRes.ok && active) {
          const convData = await convRes.json();
          setConversations(convData.conversations || []);
        }
      } catch {
        if (active) router.replace("/login");
      } finally {
        if (active) setLoading(false);
      }
    }
    loadData();
    return () => {
      active = false;
    };
  }, [router]);

  if (loading) return <LoadingScreen label="Preparing your chambers" />;

  const analysesUsed = quota?.analysesUsedThisMonth ?? 0;
  const analysesLimit = quota?.analysesLimitPerMonth ?? 3;
  const usagePct = Math.min(100, Math.round((analysesUsed / Math.max(1, analysesLimit)) * 100));
  const chatsUsed = quota?.chatUsedToday ?? 0;
  const chatsLimit = quota?.chatLimitPerDay ?? 30;
  const mattersCount = quota?.mattersCount ?? 0;
  const chatsPct = Math.min(100, Math.round((chatsUsed / Math.max(1, chatsLimit)) * 100));

  const recentItems = [
    ...analyses.map((a) => ({
      type: "analysis" as const,
      id: a.id,
      ref: a.referenceCode,
      title: a.docName,
      subtitle: a.hasReport
        ? `${a.jurisdictions.join(" · ")} · ${a.risksCount} risk findings`
        : `${a.jurisdictions.join(" · ")} · ${a.status === "failed" ? "Analysis failed, no report" : "Analysis in progress"}`,
      date: a.createdAt,
      href: a.hasReport ? `/analyses/${a.id}` : null,
    })),
    ...conversations.map((c) => ({
      type: "query" as const,
      id: c.id,
      ref: "COPILOT",
      title: c.title,
      subtitle: "Legal consultation thread",
      date: c.updatedAt,
      href: `/chat/${c.id}`,
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const ongoingCase = analyses.find((a) => a.status === "done" && a.hasReport);
  const firstName = user?.fullName?.split(" ")[0] || "Counsel";

  return (
    <div className="pb-10">
      {/* Chambers header */}
      <header className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-[var(--line)]">
        <div>
          <span className="eyebrow">Chambers Overview</span>
          <h1 className="page-title mt-4 text-[var(--text)]">
            Welcome back, <span className="text-[var(--olive)]">{firstName}.</span>
          </h1>
          <p className="mt-4 text-base text-[var(--text-secondary)]">
            {user?.fullName} · {user?.region || "BD"} jurisdiction ·{" "}
            <span className="capitalize">{user?.subscriptionTier || "Standard"}</span> tier
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5 pb-2">
          <Link href="/chat" className="cta-primary">
            Legal Copilot
          </Link>
          <Link
            href="/analyze"
            className="cta-primary"
          >
            Analyze a document
          </Link>
        </div>
      </header>

      {/* Allowance as a Shanta-style stats band: olive numerals, hairlines */}
      <section aria-label="Usage allowance" className="grid grid-cols-1 sm:grid-cols-3 border-b border-[var(--line)]">
        <div className="py-9 pr-8 sm:border-r border-[var(--line)]">
          <p className="text-[clamp(44px,5vw,64px)] font-normal leading-none text-[var(--olive)] tabular-nums">
            {analysesLimit >= 9999 ? "Unlimited" : Math.max(0, analysesLimit - analysesUsed)}
          </p>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            {analysesLimit >= 9999 ? "Document analyses allowance" : "Document analyses remaining"}
            <span className="block text-xs text-[var(--text-muted)] mt-1 tabular-nums">{analysesUsed} used this month{analysesLimit >= 9999 ? "" : ` of ${analysesLimit}`}</span>
          </p>
          <div className="mt-5 h-px bg-[var(--line)]" aria-hidden="true">
            <div className="h-px bg-[var(--olive)] editorial-transition" style={{ width: `${usagePct}%` }} />
          </div>
        </div>
        <div className="py-9 sm:px-8 sm:border-r border-[var(--line)] border-t sm:border-t-0">
          <p className="text-[clamp(44px,5vw,64px)] font-normal leading-none text-[var(--olive)] tabular-nums">
            {chatsLimit >= 9999 ? "Unlimited" : Math.max(0, chatsLimit - chatsUsed)}
          </p>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            {chatsLimit >= 9999 ? "Copilot consultations allowance" : "Copilot consultations remaining today"}
            <span className="block text-xs text-[var(--text-muted)] mt-1 tabular-nums">{chatsUsed} used{chatsLimit >= 9999 ? "" : ` of ${chatsLimit}`} · resets daily</span>
          </p>
          <div className="mt-5 h-px bg-[var(--line)]" aria-hidden="true">
            <div className="h-px bg-[var(--olive)] editorial-transition" style={{ width: `${chatsPct}%` }} />
          </div>
        </div>
        <div className="py-9 sm:pl-8 border-t sm:border-t-0 border-[var(--line)]">
          <p className="text-[clamp(44px,5vw,64px)] font-normal leading-none text-[var(--olive)] tabular-nums">
            {mattersCount}
          </p>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            Matters on record
            <span className="block text-xs text-[var(--text-muted)] mt-1">
              <Link href="/settings/subscription" className="hover:text-[var(--olive)] editorial-transition">Manage tier →</Link>
            </span>
          </p>
        </div>
      </section>

      {/* Recent work as an index, not cards */}
      <form action="/chat" method="get" className="flex flex-col sm:flex-row gap-3 py-8" role="search">
          <label className="sr-only" htmlFor="dashboard-ask">Ask Copilot anything</label>
          <input id="dashboard-ask" name="q" placeholder="Ask Copilot anything about a contract or law" className="flex-1 min-h-[64px] rounded-full border-2 border-[var(--line-strong)] bg-[var(--surface)] px-6 text-[19px] text-[var(--text)]" />
          <button type="submit" className="cta-primary">Ask</button>
        </form>
        <section aria-label="Start" className="grid grid-cols-1 md:grid-cols-2 gap-6 py-10">
          <Link href="/analyze" className="feature-card feature-card-primary block">
            <h2 className="text-[30px] font-medium">Analyze a document</h2>
            <p className="text-[20px] text-[var(--text-secondary)] mt-3">Upload or paste a contract and see risky clauses in plain language.</p>
            <span className="cta-primary mt-7">Start analysis</span>
          </Link>
          <Link href="/chat" className="feature-card feature-card-primary block">
            <h2 className="text-[30px] font-medium">Ask Copilot</h2>
            <p className="text-[20px] text-[var(--text-secondary)] mt-3">Ask a legal question and get the relevant law named in the answer.</p>
            <span className="cta-primary mt-7">Open Copilot</span>
          </Link>
        </section>
        <section aria-label="Recent work" className="pt-12">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <span className="eyebrow">Case Archive</span>
            <h2 className="section-title mt-3 text-[var(--text)]">Recent work</h2>
          </div>
          <span className="text-[12px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            {recentItems.length} on record
          </span>
        </div>

        {recentItems.length === 0 ? (
          <div className="mt-8 border-t border-[var(--line)] py-10">
            <p className="text-lg font-normal text-[var(--text-secondary)] max-w-xl leading-relaxed">
              Nothing on record yet. Upload a contract or ask Copilot a question,
              and your matters will be indexed here.
            </p>
            <Link href="/analyze" className="inline-block mt-5 text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--olive)] hover:text-[var(--text)] editorial-transition">
              Upload your first document →
            </Link>
          </div>
        ) : (
          <div className="mt-6 border-t border-[var(--line)]">
            {recentItems.slice(0, 8).map((item, i) => {
              const row = (
                <>
                <span className="text-[12px] tracking-[0.14em] text-[var(--olive)] pt-1.5 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {item.type === "analysis" ? item.ref : "Copilot"} ·{" "}
                    {new Date(item.date).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                  <span className="block mt-1.5 text-[20px] sm:text-[24px] font-normal leading-snug text-[var(--text)] truncate">
                    {item.title}
                  </span>
                  <span className="block mt-1 text-sm text-[var(--text-secondary)]">{item.subtitle}</span>
                </span>
                <span className="index-arrow text-[var(--text-muted)] pt-2" aria-hidden="true">{item.href ? "→" : ""}</span>
                </>
              );
              return item.href ? (
                <Link key={`${item.type}-${item.id}`} href={item.href} className="index-row px-1">{row}</Link>
              ) : (
                <div key={`${item.type}-${item.id}`} className="index-row px-1 opacity-70" aria-disabled="true">{row}</div>
              );
            })}
          </div>
        )}
      </section>

      {/* Ongoing matter */}
      <section aria-label="Ongoing case advisory" className="pt-14">
        <span className="eyebrow">Ongoing Matter</span>
        <h2 className="section-title mt-3 text-[var(--text)]">Recommended legal strategy</h2>

        {ongoingCase ? (
          <div className="mt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-6 border-b border-[var(--line)]">
              <p className="text-xl font-normal text-[var(--text)]">{ongoingCase.docName}</p>
              <p className="text-xs text-[var(--text-muted)]">
                <span className="font-mono text-[var(--olive)]">{ongoingCase.referenceCode}</span>
                {" · "}
                <span className="text-[var(--risk-high-text)]">{ongoingCase.risksCount} risk findings</span>
              </p>
            </div>
            <p className="mt-6 text-base sm:text-lg font-normal leading-relaxed text-[var(--text-secondary)] max-w-3xl">
              {ongoingCase.briefSummary ||
                "Your agreement contains clauses that conflict with mandatory statutory protections. Immediate review and redlining are advised prior to execution."}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 mt-10 border-t border-[var(--line)]">
              {[
                { num: "01", title: "Draft counter-redlines", desc: "Replace unenforceable restraint or penalty clauses using the statutory alternatives in your report." },
                { num: "02", title: "Consult Copilot strategy", desc: "Expand this matter into Copilot to evaluate negotiation leverage and settlement pathways." },
                { num: "03", title: "Engage regional counsel", desc: `Export your memorandum and engage a ${user?.region || "BD"} law firm for qualified review.` },
              ].map((step) => (
                <div key={step.num} className="py-7 md:pr-8 md:border-r md:last:border-r-0 md:pl-8 md:first:pl-0 border-b md:border-b-0 border-[var(--line)]">
                  <p className="text-[12px] tracking-[0.14em] text-[var(--olive)]">{step.num}</p>
                  <h3 className="mt-3 text-lg font-normal text-[var(--text)]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-8">
              <Link
                href={`/chat?analysisId=${ongoingCase.id}`}
                className="cta-primary"
              >
                Expand in Copilot
              </Link>
              <Link href={`/analyses/${ongoingCase.id}`} className="cta-primary">
                View full report
              </Link>
              <Link href="/lawyers" className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--olive)] hover:text-[var(--text)] editorial-transition py-3">
                Find a law firm →
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 border-t border-[var(--line)] py-10 flex flex-wrap items-center justify-between gap-6">
            <p className="text-lg font-normal text-[var(--text-secondary)] max-w-xl leading-relaxed">
              No ongoing matter on record. Analyze a contract and tailored case
              guidance will appear here.
            </p>
            <Link
              href="/analyze"
              className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-[2px] border border-[var(--olive)] text-[var(--olive)] hover:bg-[var(--surface-hover)] text-[12px] font-semibold uppercase tracking-[0.14em] editorial-transition"
            >
              Open Document Analyzer
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
