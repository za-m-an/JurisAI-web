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
        <div className="text-xs font-mono uppercase tracking-wider text-[#5C5A52]">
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
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#D8D0BF]">
          <div className="space-y-1">
            <span className="text-xs font-medium text-[#5F6224]">
              Monthly allowance
            </span>
            <h1 className="text-3xl font-light text-[#101E33]">
              {user?.fullName} — Chambers
            </h1>
            <p className="text-sm text-[#5C5A52]">
              Active jurisdiction: <strong className="text-[#101E33]">{user?.region || "BD"}</strong> ·{" "}
              Tier: <span className="capitalize font-medium text-[#101E33]">{user?.subscriptionTier || "Standard"}</span> ({user?.role})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/analyze"
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-[4px] bg-[#E85D1F] hover:bg-[#C94E18] text-white text-xs font-semibold editorial-transition"
            >
              Analyze New Document
            </Link>
            <Link
              href="/settings/subscription"
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-[4px] border border-[#D8D0BF] bg-[#F6F1E7] hover:bg-[#FFFCF6] text-xs font-medium text-[#101E33] editorial-transition"
            >
              Manage Tier
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#101E33]">Monthly Document Analyses</span>
              <span className="font-mono text-[#5C5A52] tabular-nums">
                {analysesUsed} / {analysesLimit} used
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#F6F1E7] border border-[#D8D0BF] overflow-hidden">
              <div
                className="h-full bg-[#7A7D2E] editorial-transition"
                style={{ width: `${usagePct}%` }}
              />
            </div>
            <p className="text-xs text-[#5C5A52] tabular-nums">
              {Math.max(0, analysesLimit - analysesUsed)} analyses remaining in this billing cycle
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#101E33]">Daily Copilot Consultations</span>
              <span className="font-mono text-[#5C5A52] tabular-nums">
                {quota?.chatsUsedToday ?? 0} / {quota?.chatsLimitPerDay ?? 30} today
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#F6F1E7] border border-[#D8D0BF] overflow-hidden">
              <div
                className="h-full bg-[#7A7D2E] editorial-transition"
                style={{
                  width: `${Math.min(
                    100,
                    Math.round(((quota?.chatsUsedToday ?? 0) / Math.max(1, quota?.chatsLimitPerDay ?? 30)) * 100)
                  )}%`,
                }}
              />
            </div>
            <p className="text-xs text-[#5C5A52]">
              Resets daily for continuous case strategy and statutory inquiries
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Recent Searches & Queries Slide */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-[#5F6224]">
              Case archive
            </span>
            <h2 className="text-2xl font-light text-[#101E33]">
              Recent Searches &amp; Queries
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollSlides("left")}
              aria-label="Slide left"
              className="p-2 rounded-[4px] border border-[#D8D0BF] bg-[#FFFCF6] hover:bg-[#EFE7D8] text-[#101E33] editorial-transition"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollSlides("right")}
              aria-label="Slide right"
              className="p-2 rounded-[4px] border border-[#D8D0BF] bg-[#FFFCF6] hover:bg-[#EFE7D8] text-[#101E33] editorial-transition"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {recentItems.length === 0 ? (
          <div className="vellum-card rounded p-8 text-center space-y-2">
            <p className="text-sm text-[#5C5A52]">
              No recent analyses or Copilot queries yet.
            </p>
            <Link
              href="/analyze"
              className="inline-block text-xs font-medium text-[#101E33] hover:underline"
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
                className="min-w-[290px] max-w-[310px] snap-start vellum-card rounded p-5 flex flex-col justify-between hover:border-[#D8D0BF] editorial-transition shrink-0"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#F6F1E7] border border-[#D8D0BF] text-[#5C5A52]">
                      {item.ref}
                    </span>
                    <span className="text-[11px] text-[#5C5A52]">
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="font-bold text-base font-medium text-[#101E33] line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5C5A52]">{item.subtitle}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#D8D0BF] flex items-center justify-between text-xs font-medium text-[#101E33]">
                  <span>{item.type === "analysis" ? "Open Report" : "Resume Copilot"}</span>
                  <span>&rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* SECTION 3: Ongoing Case Legal Suggestions (Bottom) */}
      <section className="vellum-card rounded p-6 sm:p-8 border-l-4 border-l-[#7A7D2E]">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#101E33]">
                Ongoing Case Advisory
              </span>
              <h2 className="text-2xl font-light text-[#101E33]">
                Recommended Legal Strategy
              </h2>
            </div>
            {ongoingCase && (
              <span className="text-xs font-mono text-[#5C5A52]">
                Case Ref: {ongoingCase.referenceCode}
              </span>
            )}
          </div>

          {ongoingCase ? (
            <div className="space-y-5">
              <div className="p-4 rounded bg-[#F6F1E7] border border-[#D8D0BF] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#101E33]">
                    Active Matter: {ongoingCase.docName}
                  </p>
                  <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-[#FEF3F2] text-[#B42318] border border-[#FECACA]">
                    {ongoingCase.risksCount} Risk Vectors Detected
                  </span>
                </div>
                <p className="text-xs text-[#5C5A52] leading-relaxed">
                  {ongoingCase.briefSummary ||
                    "Your agreement contains clauses that conflict with mandatory statutory protections. Immediate review and redlining are advised prior to execution."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded border border-[#D8D0BF] bg-[#FFFCF6] space-y-1.5">
                  <div className="text-[11px] font-mono uppercase text-[#5F6224]">Step 01</div>
                  <h3 className="text-sm font-semibold text-[#101E33]">
                    Draft Counter-Redlines
                  </h3>
                  <p className="text-xs text-[#5C5A52]">
                    Replace unenforceable restraint or penalty clauses using the verified statutory alternatives in your report.
                  </p>
                </div>
                <div className="p-4 rounded border border-[#D8D0BF] bg-[#FFFCF6] space-y-1.5">
                  <div className="text-[11px] font-mono uppercase text-[#5F6224]">Step 02</div>
                  <h3 className="text-sm font-semibold text-[#101E33]">
                    Consult Copilot Strategy
                  </h3>
                  <p className="text-xs text-[#5C5A52]">
                    Expand this matter into Copilot to evaluate negotiation leverage and dispute settlement pathways.
                  </p>
                </div>
                <div className="p-4 rounded border border-[#D8D0BF] bg-[#FFFCF6] space-y-1.5">
                  <div className="text-[11px] font-mono uppercase text-[#5F6224]">Step 03</div>
                  <h3 className="text-sm font-semibold text-[#101E33]">
                    Engage Regional Counsel
                  </h3>
                  <p className="text-xs text-[#5C5A52]">
                    Export your institutional letterhead memorandum and engage a top-rated {user?.region || "BD"} law firm.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={`/chat?analysisId=${ongoingCase.id}`}
                  className="px-4 py-2 rounded-[4px] bg-[#E85D1F] hover:bg-[#C94E18] text-white font-semibold text-xs font-medium editorial-transition"
                >
                  Expand Case in Copilot
                </Link>
                <Link
                  href={`/analyses/${ongoingCase.id}`}
                  className="px-4 py-2 rounded-[4px] border border-[#D8D0BF] bg-[#FFFCF6] hover:bg-[#EFE7D8] text-xs font-medium text-[#101E33] editorial-transition"
                >
                  View Full Report
                </Link>
                <Link
                  href="/lawyers"
                  className="px-4 py-2 rounded-[4px] border border-[#D8D0BF] bg-[#FFFCF6] hover:bg-[#EFE7D8] text-xs font-medium text-[#5F6224] editorial-transition"
                >
                  Find Matched Law Firm &rarr;
                </Link>
              </div>
            </div>
          ) : (
            <div className="p-5 rounded bg-[#F6F1E7] border border-[#D8D0BF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-sm text-[#5C5A52]">
                No ongoing legal matter on record. Upload a contract or ask Copilot a legal question to receive tailored case guidance here.
              </p>
              <Link
                href="/analyze"
                className="shrink-0 px-4 py-2 rounded-[4px] bg-[#101E33] text-[#F6F1E7] font-semibold text-xs font-medium"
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
