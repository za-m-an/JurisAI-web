"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import LoadingScreen from "@/components/loading-screen";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt?: string;
}

interface ConversationSummary {
  id: string;
  title: string;
  updatedAt: string;
}

interface LinkedAnalysis {
  id: string;
  referenceCode: string;
  docName: string;
  jurisdictions: string[];
  briefSummary: string | null;
}

function CopilotContent() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const routeConvId = typeof params?.id === "string" ? params.id : null;
  const expandAnalysisId = searchParams.get("analysisId");

  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [activeConvId, setActiveConvId] = useState<string | null>(routeConvId);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [linkedAnalysis, setLinkedAnalysis] = useState<LinkedAnalysis | null>(null);
  const [jurisdiction, setJurisdiction] = useState<"BD" | "US" | "EU">("BD");
  const [input, setInput] = useState(searchParams.get("q") || "");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [convError, setConvError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!sending) { setElapsed(0); return; }
    const started = Date.now();
    const timer = setInterval(() => setElapsed(Math.floor((Date.now() - started) / 1000)), 1000);
    return () => clearInterval(timer);
  }, [sending]);

  function handleCancelSend() {
    abortRef.current?.abort();
  }
  const autoExpandedRef = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const meRes = await fetch("/api/auth/me");
        if (!meRes.ok) {
          router.replace("/login");
          return;
        }
        const meData = await meRes.json();
        if (meData.user?.region) {
          setJurisdiction(meData.user.region);
        }

        const convRes = await fetch("/api/conversations");
        if (convRes.ok && active) {
          const convData = await convRes.json();
          setConversations(convData.conversations || []);
        }

        if (routeConvId) {
          const msgRes = await fetch(`/api/conversations/${routeConvId}`);
          if (msgRes.ok && active) {
            const msgData = await msgRes.json();
            setMessages(msgData.messages || []);
            setActiveConvId(routeConvId);
            setConvError("");
          } else if (active) {
            setActiveConvId(null);
            setMessages([]);
            setConvError("This consultation is unavailable or you do not have permission to view it.");
          }
        } else if (expandAnalysisId && !autoExpandedRef.current) {
          autoExpandedRef.current = true;
          const anRes = await fetch(`/api/analyses/${expandAnalysisId}`);
          if (anRes.ok && active) {
            const anData = await anRes.json();
            const analysis = anData.analysis;
            if (analysis) {
              setLinkedAnalysis(analysis);
              if (analysis.jurisdictions?.[0]) {
                setJurisdiction(analysis.jurisdictions[0]);
              }
              await triggerAutoExpandCounsel(analysis);
            }
          }
        }
      } catch {
        // ignore
      } finally {
        if (active) setLoading(false);
      }
    }
    init();
    return () => {
      active = false;
    };
  }, [routeConvId, expandAnalysisId, router]);

  async function triggerAutoExpandCounsel(analysis: LinkedAnalysis) {
    const prompt = `I have just completed the legal analysis for "${analysis.docName}" (Reference: ${analysis.referenceCode}). Based on the identified statutory risks and findings, explain clearly what I should do next and what the best legal decision is for my position.`;

    const tempUserMsg: ChatMessage = {
      id: `temp-u-${Date.now()}`,
      role: "user",
      content: prompt,
    };
    setMessages([tempUserMsg]);
    setSending(true);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: prompt,
          analysisId: analysis.id,
          jurisdictions: analysis.jurisdictions?.length ? analysis.jurisdictions : [jurisdiction],
          mode: "conversational",
        }),
      });

      const data = await res.json();
      if (res.ok) {
        const cleanReply = stripDisclaimer(data.reply || data.answer_markdown || "");
        setActiveConvId(data.conversationId);
        setMessages([
          tempUserMsg,
          {
            id: `temp-a-${Date.now()}`,
            role: "assistant",
            content: cleanReply,
          },
        ]);
        refreshConversations();
      }
    } catch {
      setMessages([tempUserMsg, { id: `temp-c-${Date.now()}`, role: "assistant", content: "Request cancelled. You can ask again when ready." }]);
    } finally {
      abortRef.current = null;
      setSending(false);
    }
  }

  async function refreshConversations() {
    const res = await fetch("/api/conversations");
    if (res.ok) {
      const data = await res.json();
      setConversations(data.conversations || []);
    }
  }

  function stripDisclaimer(text: string): string {
    return text
      .replace(/\*?This (memorandum|analysis|response|information) is (system-generated )?(informational )?(analysis|purposes)[\s\S]*?(legal advice|made)\.?\*?/gi, "")
      .replace(/\*?Not formal legal advice\.?\*?/gi, "")
      .replace(/\n---\s*$/g, "")
      .trim();
  }

  async function handleSelectConversation(convId: string) {
    setActiveConvId(convId);
    setLinkedAnalysis(null);
    const res = await fetch(`/api/conversations/${convId}`);
    if (res.ok) {
      const data = await res.json();
      setMessages(data.messages || []);
    }
  }

  function handleNewConsultation() {
    setActiveConvId(null);
    setLinkedAnalysis(null);
    setMessages([]);
    router.push("/chat");
  }

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || sending) return;

    const userText = input.trim();
    setInput("");
    const optimisticMsg: ChatMessage = {
      id: `temp-${Date.now()}`,
      role: "user",
      content: userText,
    };
    setMessages((prev) => [...prev, optimisticMsg]);
    setSending(true);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversationId: activeConvId,
          message: userText,
          analysisId: linkedAnalysis?.id || null,
          jurisdictions: [jurisdiction],
          mode: "conversational",
        }),
      });

      const data = await res.json();
      if (res.ok) {
        if (data.conversationId && !activeConvId) {
          setActiveConvId(data.conversationId);
          refreshConversations();
        }
        const reply = stripDisclaimer(data.reply || data.answer_markdown || "");
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            role: "assistant",
            content: reply,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "assistant",
            content: data.message || "Unable to complete your request right now.",
          },
        ]);
      }
    } catch (err) {
      const cancelled = err instanceof DOMException && err.name === "AbortError";
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: cancelled
            ? "Request cancelled. You can ask again when ready."
            : "Connection interrupted. Please try sending your question again.",
        },
      ]);
    } finally {
      abortRef.current = null;
      setSending(false);
    }
  }

  if (loading) return <LoadingScreen label="Preparing Legal Copilot" />;

  const prompts = [
    "Is a 5-year post-termination non-compete enforceable under Bangladesh Contract Act 1872 s. 27?",
    "How do Bangladeshi courts distinguish liquidated damages from penalties under s. 74?",
    "Can a commercial agreement shorten the statutory limitation period for filing claims under s. 28?",
    "Draft a balanced arbitration and governing-law clause for a cross-border supply contract.",
  ];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[330px_minmax(0,1fr)] xl:grid-cols-[370px_minmax(0,1fr)] lg:h-[calc(100dvh-176px)] lg:min-h-[540px]">
      {/* Consultation index */}
      <aside className="app-card flex min-h-0 min-w-0 flex-col !p-5">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pb-5 border-b border-[var(--line)]">
          <div>
            <span className="eyebrow">Chats</span>
            <h2 className="mt-2 text-[22px] leading-tight font-normal text-[var(--text)]">Your conversations</h2>
          </div>
          <button
            type="button"
            onClick={handleNewConsultation}
            className="shrink-0 whitespace-nowrap rounded-full border border-[var(--line-strong)] px-4 py-2 text-[15px] font-semibold text-[var(--brass)] hover:bg-[var(--surface-hover)] editorial-transition"
          >
            + New chat
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-2 max-h-44 lg:max-h-none">
          {conversations.length === 0 ? (
            <p className="text-sm text-[var(--text-muted)] py-6 leading-relaxed">
              No prior consultations yet. Your first question begins the archive.
            </p>
          ) : (
            conversations.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => handleSelectConversation(c.id)}
                aria-current={activeConvId === c.id ? "true" : undefined}
                className={`w-full text-left px-3 py-3 rounded-[14px] editorial-transition group ${
                  activeConvId === c.id ? "" : "opacity-70 hover:opacity-100"
                }`}
              >
                <span className={`block text-[15.5px] leading-snug break-words [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden group-hover:text-[var(--olive)] editorial-transition ${activeConvId === c.id ? "text-[var(--olive)]" : "text-[var(--text)]"}`}>
                  {c.title}
                </span>
                <span className="block mt-1 text-[14px] text-[var(--text-muted)]">
                  {new Date(c.updatedAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="pt-6">
          <span id="copilot-jurisdiction-label" className="mb-3 block break-words text-[15px] font-semibold text-[var(--text-muted)]">
            Governing law
          </span>
          <div className="grid grid-cols-3 border border-[var(--line)]" role="radiogroup" aria-labelledby="copilot-jurisdiction-label">
            {(["BD", "US", "EU"] as const).map((code) => (
              <button
                key={code}
                type="button"
                role="radio"
                aria-checked={jurisdiction === code}
                onClick={() => setJurisdiction(code)}
                className={`min-h-[48px] text-sm tracking-[0.14em] border-r last:border-r-0 border-[var(--line)] editorial-transition ${
                  jurisdiction === code
                    ? "bg-[var(--surface-selected)] text-[var(--olive)] font-medium"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                }`}
              >
                {code}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            {jurisdiction === "BD" ? "Bangladesh" : jurisdiction === "US" ? "United States" : "European Union"} statutory codes
          </p>
        </div>
      </aside>

      {/* Counsel column */}
      <section className="flex min-h-0 min-w-0 flex-col border-t border-[var(--line)] pt-5 lg:border-t-0 lg:pt-0">
        <header className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-[var(--line)]">
          <div>
            <span className="eyebrow">Legal Copilot</span>
            <h1 className="page-title mt-3 text-[var(--text)]">Legal Copilot</h1>
          </div>
          {linkedAnalysis && (
            <p className="text-xs text-[var(--text-secondary)] pb-2">
              <span className="font-mono text-[var(--olive)]">{linkedAnalysis.referenceCode}</span>
              {" · "}
              <span className="font-medium text-[var(--text)]">{linkedAnalysis.docName}</span>
            </p>
          )}
        </header>

        <div className="min-h-[280px] flex-1 overflow-y-auto overscroll-contain py-5 pb-8">
          {convError && (
            <div className="max-w-[760px] mx-auto mb-6 p-4 rounded-[14px] bg-[var(--risk-high-bg)] border border-[var(--risk-high-text)]/30 text-[var(--risk-high-text)] text-xs font-medium flex items-center justify-between gap-3">
              <span>{convError}</span>
              <button
                type="button"
                onClick={() => {
                  setConvError("");
                  handleNewConsultation();
                }}
                className="underline shrink-0"
              >
                Start new consultation
              </button>
            </div>
          )}
          {messages.length === 0 && !convError && (
            <div className="max-w-[760px] mx-auto pt-2 pb-4">
              <h2 className="text-center text-[clamp(26px,3.5vw,34px)] font-normal leading-tight text-[var(--text)]">
                Where should your review begin?
              </h2>
              <p className="mt-4 text-center text-[15px] font-normal leading-relaxed text-[var(--text-muted)] max-w-xl mx-auto">
                Statutory remedies, enforceability, and negotiation strategy under
                your governing law. Not legal advice: have qualified counsel review before acting.
              </p>
              <div className="mt-8 grid gap-2 sm:grid-cols-2">
                {prompts.map((prompt, i) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setInput(prompt)}
                    className="w-full flex items-center gap-3 text-left px-4 py-3 rounded-[16px] border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] editorial-transition group"
                  >
                    <span className="text-[12px] tracking-[0.14em] text-[var(--olive)] pt-1">0{i + 1}</span>
                    <span className="min-w-0 text-[15.5px] font-normal leading-snug text-[var(--text)]">{prompt}</span>
                    <span className="ml-auto text-[var(--text-muted)] group-hover:text-[var(--olive)] editorial-transition" aria-hidden="true">→</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-8 max-w-[760px] mx-auto">
            {messages.map((m) =>
              m.role === "user" ? (
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[85%] sm:max-w-[75%]">
                    <div className="bg-[var(--surface-selected)] rounded-[20px] px-5 py-3.5 text-base leading-relaxed text-[var(--text)] whitespace-pre-wrap">
                      {m.content}
                    </div>
                  </div>
                </div>
              ) : (
                <article key={m.id} aria-label="Juris AI counsel response">
                  <div>
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: ({ children }) => <h2 className="section-title text-[var(--text)] mt-6 mb-3 first:mt-0">{children}</h2>,
                        h2: ({ children }) => <h3 className="text-xl font-normal text-[var(--olive)] mt-7 mb-2.5 first:mt-0">{children}</h3>,
                        h3: ({ children }) => <h4 className="text-base font-medium text-[var(--text)] mt-5 mb-1.5">{children}</h4>,
                        p: ({ children }) => <p className="text-[15px] sm:text-base text-[var(--text)]/90 leading-[1.75] mb-4 last:mb-0">{children}</p>,
                        strong: ({ children }) => <strong className="font-medium text-[var(--text)]">{children}</strong>,
                        ul: ({ children }) => <ul className="list-disc pl-5 space-y-2 mb-4 text-[15px] text-[var(--text-secondary)]">{children}</ul>,
                        ol: ({ children }) => <ol className="list-decimal pl-5 space-y-2 mb-4 text-[15px] text-[var(--text-secondary)]">{children}</ol>,
                        li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                        blockquote: ({ children }) => (
                          <blockquote className="border-l-2 border-[var(--olive)] pl-5 py-1 my-5 text-[15px] text-[var(--text-secondary)] italic">{children}</blockquote>
                        ),
                        hr: () => <hr className="border-[var(--line)] my-6" />,
                        code: ({ children }) => (
                          <code className="font-mono text-[13px] px-1.5 py-0.5 bg-[var(--surface)] border border-[var(--line)] text-[var(--olive)]">{children}</code>
                        ),
                        table: ({ children }) => (
                          <div className="overflow-x-auto my-5 border border-[var(--line)]">
                            <table className="w-full text-left border-collapse text-sm">{children}</table>
                          </div>
                        ),
                        thead: ({ children }) => (
                          <thead className="bg-[var(--surface-raised)] border-b border-[var(--line)] text-[12px] uppercase tracking-[0.14em] text-[var(--olive)]">{children}</thead>
                        ),
                        tbody: ({ children }) => <tbody className="divide-y divide-[var(--line)]">{children}</tbody>,
                        th: ({ children }) => <th className="py-2.5 px-3.5 font-medium">{children}</th>,
                        td: ({ children }) => <td className="py-2.5 px-3.5 text-[var(--text)]/90 align-top">{children}</td>,
                      }}
                    >
                      {m.content}
                    </ReactMarkdown>
                  </div>
                  <div className="mt-5 flex items-center gap-1">
                    <button type="button" onClick={() => navigator.clipboard?.writeText(m.content)} aria-label="Copy response" title="Copy" className="min-h-[40px] min-w-[40px] rounded-full text-[var(--text-muted)] hover:text-[var(--olive)] hover:bg-[var(--surface-hover)] editorial-transition">⧉</button>
                    <span className="text-[12px] uppercase tracking-[0.14em] text-[var(--text-muted)] ml-2">AI draft · check citations before use</span>
                  </div>
                </article>
              )
            )}
          </div>

          {sending && (
            <div className="max-w-[760px] mx-auto mt-12" role="status" aria-label="Formulating counsel">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--olive)] mb-3">AI draft · check citations before use</p>
              <div className="h-px bg-[var(--line)] overflow-hidden" aria-hidden="true">
                <div className="pulse-line h-px bg-[var(--olive)]" />
              </div>
              <p className="mt-3 text-sm font-normal text-[var(--text-muted)]">
                {elapsed < 15 ? "Formulating counsel" : elapsed < 45 ? "Reviewing statutory sources" : "Still working, complex questions can take a minute or more"}
                {" · "}{elapsed}s elapsed
              </p>
              <button type="button" onClick={handleCancelSend} className="mt-3 min-h-[44px] px-5 rounded-full border border-[var(--line-strong)] text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)] hover:text-[var(--olive)] editorial-transition">
                Cancel request
              </button>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <form onSubmit={handleSend} className="pt-4 pb-2 max-w-[760px] mx-auto w-full">
          <div className="flex items-end gap-2 rounded-[24px] bg-[var(--surface)] border border-[var(--line)] shadow-[0_12px_40px_var(--shadow)] px-3 py-2">
            <textarea
              id="copilot-composer"
              aria-label="Legal question or clause to review"
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
              placeholder="Ask Juris AI"
              className="flex-1 resize-none bg-transparent outline-none px-4 py-3 text-base font-normal text-[var(--text)] placeholder:text-[var(--text-muted)]"
            />
            <button
              type="submit"
              aria-label="Send message to Legal Copilot"
              disabled={!input.trim() || sending}
              className="min-h-[48px] px-6 rounded-full bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] disabled:bg-[var(--surface-selected)] disabled:text-[var(--text-muted)] disabled:cursor-not-allowed text-[12px] font-semibold uppercase tracking-[0.14em] editorial-transition shrink-0"
            >
              {sending ? "Sending" : "Send →"}
            </button>
          </div>
          <p className="mt-3 text-center text-[12px] text-[var(--text-muted)]">
            Not legal advice: Juris AI provides automated legal information and contract analysis assistance, not formal legal counsel. Have a qualified lawyer review before acting. · Enter to send
          </p>
        </form>
      </section>
    </div>
  );
}

export default function CopilotPage() {
  return (
    <Suspense fallback={<LoadingScreen label="Preparing Legal Copilot" />}>
      <CopilotContent />
    </Suspense>
  );
}
