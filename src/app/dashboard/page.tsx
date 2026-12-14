"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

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
  chatsUsedToday: number;
  chatsLimitPerDay: number;
}

interface AnalysisSummary {
  id: string;
  referenceCode: string;
  docName: string;
  status: "processing" | "done" | "failed";
  jurisdictions: string[];
  briefSummary: string | null;
  risksCount: number;
  createdAt: string;
}

interface ConversationItem {
  id: string;
  title: string;
  updatedAt: string;
}

export default function HomeWorkspacePage() {
  const router = useRouter();
  const slideRef = useRef<HTMLDivElement>(null);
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

  function scrollSlides(direction: "left" | "right") {
    if (!slideRef.current) return;
    const offset = direction === "left" ? -340 : 340;
    slideRef.current.scrollBy({ left: offset, behavior: "smooth" });
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
          Loading workspace...
        </div>
      </div>
    );
  }

  const analysesUsed = quota?.analysesUsedThisMonth ?? 0;
  const analysesLimit = quota?.analysesLimitPerMonth ?? 3;
  const usagePct = Math.min(100, Math.round((analysesUsed / Math.max(1, analysesLimit)) * 100));

  const recentItems = [
    ...analyses.map((a) => ({
      type: "analysis" as const,
      id: a.id,
      ref: a.referenceCode,
      title: a.docName,
      subtitle: `${a.jurisdictions.join(" · ")} · ${a.risksCount} risk findings`,
      date: a.createdAt,
      href: `/analyses/${a.id}`,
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

  const ongoingCase = analyses.find((a) => a.status === "done");

  return (
    <div className="space-y-10 pb-8">
      {/* SECTION 1: Monthly Usage & Subscription Tier */}
      <section className="glass-vellum rounded-[4px] p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[var(--line)]">
          <div className="space-y-1">
            <span className="text-xs font-medium text-[var(--olive)]">
              Monthly allowance
            </span>
            <h1 className="text-3xl font-light text-[var(--text)]">
              {user?.fullName} — Chambers
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Active jurisdiction: <strong className="text-[var(--text)]">{user?.region || "BD"}</strong> ·{" "}
              Tier: <span className="capitalize font-medium text-[var(--text)]">{user?.subscriptionTier || "Standard"}</span> ({user?.role})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/analyze"
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-[4px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] text-xs font-semibold editorial-transition"
            >
              Analyze New Document
            </Link>
            <Link
              href="/settings/subscription"
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-[4px] border border-[var(--line)] bg-[var(--bg)] hover:bg-[var(--surface)] text-xs font-medium text-[var(--text)] editorial-transition"
            >
              Manage Tier
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[var(--text)]">Monthly Document Analyses</span>
              <span className="font-mono text-[var(--text-secondary)] tabular-nums">
                {analysesUsed} / {analysesLimit} used
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-[var(--bg)] border border-[var(--line)] overflow-hidden">
              <div
                className="h-full bg-[var(--action)] editorial-transition"
                style={{ width: `${usagePct}%` }}
              />
            </div>
            <p className="text-xs text-[var(--text-secondary)] tabular-nums">
              {Math.max(0, analysesLimit - analysesUsed)} analyses remaining in this billing cycle
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[var(--text)]">Daily Copilot Consultations</span>
              <span className="font-mono text-[var(--text-secondary)] tabular-nums">
                {quota?.chatsUsedToday ?? 0} / {quota?.chatsLimitPerDay ?? 30} today
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-[var(--bg)] border border-[var(--line)] overflow-hidden">
              <div
                className="h-full bg-[var(--action)] editorial-transition"
                style={{
                  width: `${Math.min(
                    100,
                    Math.round(((quota?.chatsUsedToday ?? 0) / Math.max(1, quota?.chatsLimitPerDay ?? 30)) * 100)
                  )}%`,
                }}
              />
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              Resets daily for continuous case strategy and statutory inquiries
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Recent Searches & Queries Slide */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-[var(--olive)]">
              Case archive
            </span>
            <h2 className="text-2xl font-light text-[var(--text)]">
              Recent Searches &amp; Queries
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollSlides("left")}
              aria-label="Slide left"
              className="p-2 rounded-[4px] border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-raised)] text-[var(--text)] editorial-transition"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollSlides("right")}
              aria-label="Slide right"
              className="p-2 rounded-[4px] border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-raised)] text-[var(--text)] editorial-transition"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {recentItems.length === 0 ? (
          <div className="vellum-card rounded p-8 text-center space-y-2">
            <p className="text-sm text-[var(--text-secondary)]">
              No recent analyses or Copilot queries yet.
            </p>
            <Link
              href="/analyze"
              className="inline-block text-xs font-medium text-[var(--text)] hover:underline"
            >
              Upload your first legal document &rarr;
            </Link>
          </div>
        ) : (
          <div
            ref={slideRef}
            className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: "thin" }}
          >
            {recentItems.map((item) => (
              <Link
                key={`${item.type}-${item.id}`}
                href={item.href}
                className="min-w-[290px] max-w-[310px] snap-start vellum-card rounded p-5 flex flex-col justify-between hover:border-[var(--line)] editorial-transition shrink-0"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--bg)] border border-[var(--line)] text-[var(--text-secondary)]">
                      {item.ref}
                    </span>
                    <span className="text-[11px] text-[var(--text-secondary)]">
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="font-bold text-base font-medium text-[var(--text)] line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">{item.subtitle}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--line)] flex items-center justify-between text-xs font-medium text-[var(--text)]">
                  <span>{item.type === "analysis" ? "Open Report" : "Resume Copilot"}</span>
                  <span>&rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* SECTION 3: Ongoing Case Legal Suggestions (Bottom) */}
      <section className="vellum-card rounded p-6 sm:p-8 border-l-4 border-l-[var(--olive)]">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--text)]">
                Ongoing Case Advisory
              </span>
              <h2 className="text-2xl font-light text-[var(--text)]">
                Recommended Legal Strategy
              </h2>
            </div>
            {ongoingCase && (
              <span className="text-xs font-mono text-[var(--text-secondary)]">
                Case Ref: {ongoingCase.referenceCode}
              </span>
            )}
          </div>

          {ongoingCase ? (
            <div className="space-y-5">
              <div className="p-4 rounded bg-[var(--bg)] border border-[var(--line)] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[var(--text)]">
                    Active Matter: {ongoingCase.docName}
                  </p>
                  <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-[var(--risk-high-bg)] text-[var(--risk-high-text)] border border-[var(--risk-high-text)]/30">
                    {ongoingCase.risksCount} Risk Vectors Detected
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {ongoingCase.briefSummary ||
                    "Your agreement contains clauses that conflict with mandatory statutory protections. Immediate review and redlining are advised prior to execution."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded border border-[var(--line)] bg-[var(--surface)] space-y-1.5">
                  <div className="text-[11px] font-mono uppercase text-[var(--olive)]">Step 01</div>
                  <h3 className="text-sm font-semibold text-[var(--text)]">
                    Draft Counter-Redlines
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Replace unenforceable restraint or penalty clauses using the verified statutory alternatives in your report.
                  </p>
                </div>
                <div className="p-4 rounded border border-[var(--line)] bg-[var(--surface)] space-y-1.5">
                  <div className="text-[11px] font-mono uppercase text-[var(--olive)]">Step 02</div>
                  <h3 className="text-sm font-semibold text-[var(--text)]">
                    Consult Copilot Strategy
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Expand this matter into Copilot to evaluate negotiation leverage and dispute settlement pathways.
                  </p>
                </div>
                <div className="p-4 rounded border border-[var(--line)] bg-[var(--surface)] space-y-1.5">
                  <div className="text-[11px] font-mono uppercase text-[var(--olive)]">Step 03</div>
                  <h3 className="text-sm font-semibold text-[var(--text)]">
                    Engage Regional Counsel
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Export your institutional letterhead memorandum and engage a top-rated {user?.region || "BD"} law firm.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={`/chat?analysisId=${ongoingCase.id}`}
                  className="px-4 py-2 rounded-[4px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] font-semibold text-xs font-medium editorial-transition"
                >
                  Expand Case in Copilot
                </Link>
                <Link
                  href={`/analyses/${ongoingCase.id}`}
                  className="px-4 py-2 rounded-[4px] border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-raised)] text-xs font-medium text-[var(--text)] editorial-transition"
                >
                  View Full Report
                </Link>
                <Link
                  href="/lawyers"
                  className="px-4 py-2 rounded-[4px] border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-raised)] text-xs font-medium text-[var(--olive)] editorial-transition"
                >
                  Find Matched Law Firm &rarr;
                </Link>
              </div>
            </div>
          ) : (
            <div className="p-5 rounded bg-[var(--bg)] border border-[var(--line)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-sm text-[var(--text-secondary)]">
                No ongoing legal matter on record. Upload a contract or ask Copilot a legal question to receive tailored case guidance here.
              </p>
              <Link
                href="/analyze"
                className="shrink-0 px-4 py-2 rounded-[4px] bg-[var(--surface-selected)] text-[var(--text)] border border-[var(--olive)] font-semibold text-xs font-medium"
              >
                Open Document Analyzer
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
