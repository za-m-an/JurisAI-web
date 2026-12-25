"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import LoadingScreen from "@/components/loading-screen";
import { MarkMedallion } from "@/components/marks";

const AGENT_STEPS = [
  {
    title: "Reviewing Document Structure",
    desc: "Parsing operative clauses, covenants, and obligations.",
  },
  {
    title: "Cross-Referencing Governing Statutes",
    desc: "Matching provisions against statutory codes and judicial precedents.",
  },
  {
    title: "Evaluating Enforceability & Risk Exposure",
    desc: "Identifying void clauses, penalty traps, and jurisdictional conflicts.",
  },
  {
    title: "Drafting Legal Memorandum",
    desc: "Compiling structured findings and institutional letterhead report.",
  },
];

export default function DocumentAnalyzerPage() {
  const router = useRouter();
  const [inputMode, setInputMode] = useState<"file" | "text">("file");
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [governingLaw, setGoverningLaw] = useState<"BD" | "US" | "EU">("BD");
  const [extraContext, setExtraContext] = useState("");
  const [dragging, setDragging] = useState(false);

  const [analyzing, setAnalyzing] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [error, setError] = useState("");
  const [loadingAuth, setLoadingAuth] = useState(true);
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (error) errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [error]);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.user) {
          router.replace("/login");
          return;
        }
        if (data.user.region && ["BD", "US", "EU"].includes(data.user.region)) {
          setGoverningLaw(data.user.region);
        }
        setLoadingAuth(false);
      })
      .catch(() => router.replace("/login"));
  }, [router]);

  useEffect(() => {
    if (!analyzing) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev < AGENT_STEPS.length - 1 ? prev + 1 : prev));
    }, 2400);
    return () => clearInterval(interval);
  }, [analyzing]);

  function handleFileDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) {
      setFile(dropped);
      setError("");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (inputMode === "file" && !file) {
      setError("Please select a PDF, DOCX, or TXT legal document to analyze.");
      return;
    }
    if (inputMode === "text" && text.trim().length < 200) {
      setError("Please provide at least 200 characters of contract text for analysis.");
      return;
    }

    setAnalyzing(true);
    setActiveStep(0);

    try {
      const formData = new FormData();
      if (inputMode === "file" && file) {
        formData.append("file", file);
      } else {
        formData.append("text", text.trim());
      }
      formData.append("jurisdictions", JSON.stringify([governingLaw]));
      if (extraContext.trim()) {
        formData.append("analysisNote", extraContext.trim());
      }

      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Unable to complete document analysis.");
        setAnalyzing(false);
        return;
      }

      setActiveStep(AGENT_STEPS.length - 1);
      router.push(`/analyses/${data.analysisId}`);
    } catch {
      setError("Network error occurred while analyzing your document.");
      setAnalyzing(false);
    }
  }

  if (loadingAuth) return <LoadingScreen label="Preparing Document Analyzer" />;

  return (
    <div className="mx-auto max-w-[980px] pb-8">
      <header className="pb-7 border-b border-[var(--line)]">
        <MarkMedallion kind="analyzer" className="mb-4 h-14 w-14" />
        <span className="eyebrow">Document Analyzer</span>
        <h1 className="page-title mt-4 text-[var(--text)]">Check your contract</h1>
        <p className="mt-5 text-base sm:text-lg font-normal text-[var(--text-secondary)] max-w-2xl leading-relaxed">
          Upload an agreement, choose its governing law, and add case context.
          You receive clause-level statutory findings and a formal memorandum.
        </p>
      </header>

      {analyzing ? (
        <div className="pt-12">
          <div>
            <span className="eyebrow">Review in progress</span>
            <h2 className="section-title mt-3 text-[var(--text)]">Examining your document…</h2>
            <div className="mt-8 h-px bg-[var(--line)] overflow-hidden" aria-hidden="true">
              <div className="loading-line h-px bg-[var(--olive)]" />
            </div>
          </div>

          <div className="mt-4">
            {AGENT_STEPS.map((step, idx) => {
              const isDone = idx < activeStep;
              const isCurrent = idx === activeStep;
              return (
                <div
                  key={step.title}
                  className={`py-6 border-b border-[var(--line)] editorial-transition flex items-baseline gap-6 ${isCurrent || isDone ? "" : "opacity-45"}`}
                >
                  <span className={`text-sm tracking-[0.14em] tabular-nums shrink-0 ${isDone || isCurrent ? "text-[var(--olive)]" : "text-[var(--text-muted)]"}`}>
                    {isDone ? "✓" : `0${idx + 1}`}
                  </span>
                  <div>
                    <h3 className={`text-lg sm:text-xl font-normal ${isCurrent ? "text-[var(--olive)]" : "text-[var(--text)]"}`}>{step.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="pt-7 space-y-6">
          {error && (
            <div ref={errorRef} role="alert" className="p-3.5 rounded-[14px] bg-[var(--risk-high-bg)] border border-[var(--risk-high-text)]/30 text-[var(--risk-high-text)] text-xs font-medium">
              {error}
            </div>
          )}

          {/* 1. Governing Law Selection */}
          <div className="app-card space-y-2">
            <span id="gov-law-label" className="block break-words text-[15px] font-semibold uppercase tracking-[0.08em] text-[var(--olive)]">Governing law</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--line)] mt-5" role="radiogroup" aria-labelledby="gov-law-label">
              {[
                { code: "BD" as const, title: "Bangladesh Law", sub: "Contract Act, Penal Code, Labour & Statutory Codes" },
                { code: "US" as const, title: "United States Law", sub: "Federal Commercial, Antitrust & Arbitration Codes" },
                { code: "EU" as const, title: "European Union Law", sub: "GDPR, TFEU Competition & Civil Regulations" },
              ].map((law) => (
                <button
                  key={law.code}
                  type="button"
                  role="radio"
                  aria-checked={governingLaw === law.code}
                  onClick={() => setGoverningLaw(law.code)}
                  className={`p-6 min-h-[44px] text-left border-b sm:border-b-0 sm:border-r last:border-b-0 sm:last:border-r-0 border-[var(--line)] editorial-transition ${
                    governingLaw === law.code
                      ? "bg-[var(--surface-selected)]"
                      : "hover:bg-[var(--surface-hover)]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-normal text-[var(--text)]">{law.title}</span>
                    <span className="text-sm tracking-[0.14em] text-[var(--olive)]">
                      {law.code}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">{law.sub}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Document Upload or Paste */}
          <div className="app-card space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="eyebrow">The document</span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setInputMode("text");
                    setFile(null);
                    setText(
                      "COMMERCIAL SUPPLY AND DISTRIBUTION AGREEMENT (SAMPLE)\n\n" +
                      "Clause 1, Governing Law: This Agreement shall be governed by the Laws of Bangladesh.\n" +
                      "Clause 2, Exclusivity & Pricing: Distributor shall exclusively purchase from Supplier for 10 years and shall not resell below Supplier's minimum price list.\n" +
                      "Clause 3, Post-Termination Restraint: Upon termination, Distributor and its directors shall not engage in any competing business anywhere in Bangladesh for 5 years.\n" +
                      "Clause 4, Stipulated Penalty: Any delayed payment incurs 3% monthly compound penalty plus immediate forfeiture of 24 months' advance deposit regardless of actual loss.\n" +
                      "Clause 5, Limitation of Claims: Any claim by Distributor must be brought within 60 days or be permanently extinguished."
                    );
                  }}
                  className="min-h-[38px] px-3 py-1 rounded-[14px] border border-[var(--line-strong)] bg-[var(--surface-raised)] hover:bg-[var(--surface-hover)] text-xs font-mono text-[var(--olive)] editorial-transition"
                >
                  Use sample agreement
                </button>
                <div className="inline-flex rounded-[14px] border border-[var(--line)] bg-[var(--bg)] p-0.5">
                  <button
                    type="button"
                    aria-pressed={inputMode === "file"}
                    onClick={() => setInputMode("file")}
                    className={`min-h-[36px] px-3 py-1 rounded-[14px] text-xs font-medium editorial-transition ${
                      inputMode === "file" ? "bg-[var(--surface-selected)] text-[var(--text)]" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    Upload File
                  </button>
                  <button
                    type="button"
                    aria-pressed={inputMode === "text"}
                    onClick={() => setInputMode("text")}
                    className={`min-h-[36px] px-3 py-1 rounded-[14px] text-xs font-medium editorial-transition ${
                      inputMode === "text" ? "bg-[var(--surface-selected)] text-[var(--text)]" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    Paste Text
                  </button>
                </div>
              </div>
            </div>

            {inputMode === "file" ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleFileDrop}
                className={`rounded-[18px] border-[1.5px] p-8 sm:p-12 text-center editorial-transition ${
                  dragging
                    ? "border-[var(--brass)] bg-[var(--surface-raised)]"
                    : "border-[var(--line-strong)] bg-[var(--bg)] hover:border-[var(--brass)]"
                }`}
              >
                <input
                  id="doc-upload"
                  type="file"
                  accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="hidden"
                />
                <label htmlFor="doc-upload" className="cursor-pointer space-y-2 block">
                  <div className="mx-auto flex flex-col items-center gap-2" aria-hidden="true">
                    <span className="block w-10 h-[2px] bg-[var(--olive)]" />
                    <span className="block w-7 h-[2px] bg-[var(--olive)]" />
                    <span className="block w-4 h-[2px] bg-[var(--olive)]" />
                  </div>
                  {file ? (
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-[var(--text)]">{file.name}</p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {(file.size / 1024).toFixed(1)} KB · Click anywhere here to replace file
                      </p>
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setFile(null);
                          }}
                          className="min-h-[36px] px-3 py-1 rounded-[14px] border border-[var(--line-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-mono text-[var(--risk-high-text)] editorial-transition"
                        >
                          Remove file
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-0.5">
                      <p className="text-xl font-normal text-[var(--text)] pt-3">Drop your contract here, or choose a file</p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Accepted formats: text-based PDF, DOCX, and TXT (up to 4 MB). AI-generated analysis requires review by qualified counsel.
                      </p>
                    </div>
                  )}
                </label>
              </div>
            ) : (
              <div className="space-y-1.5">
                <label htmlFor="contract-paste" className="sr-only">
                  Contract text
                </label>
                <textarea
                  id="contract-paste"
                  rows={8}
                  maxLength={150000}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Paste the full agreement or disputed contract clauses here (minimum 200 characters)..."
                  className="block min-h-[220px] w-full resize-y rounded-[14px] px-5 py-4 pb-7 border border-[var(--line)] bg-[var(--surface)] text-[15px] leading-relaxed text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--olive)] editorial-transition"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-mono">
                  <span className={text.length > 0 && text.length < 200 ? "text-[var(--risk-moderate-text)]" : "text-[var(--text-muted)]"}>
                    {text.length > 0 && text.length < 200
                      ? `Minimum 200 characters required (${200 - text.length} more needed)`
                      : "Minimum 200 characters · Informational analysis only"}
                  </span>
                  <span className="text-[var(--text-secondary)]">
                    {text.length.toLocaleString()} / 150,000 characters
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 3. Extra Context Prompt Box */}
          <div className="app-card space-y-2">
            <label htmlFor="extraContext" className="eyebrow">Case context <span className="normal-case tracking-normal text-[var(--text-muted)]">(optional)</span></label>
            <textarea
              id="extraContext"
              rows={4}
              value={extraContext}
              onChange={(e) => setExtraContext(e.target.value)}
              placeholder="Describe your position (e.g., 'We are the distributor negotiating termination penalties and non-compete limits') or highlight specific clauses of concern..."
              className="mt-3 block min-h-[128px] w-full resize-y rounded-[14px] border border-[var(--line)] bg-[var(--surface)] px-4 py-4 pb-7 text-base leading-relaxed font-normal text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--olive)] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-[var(--risk-high-text)] text-right">{error}</p>
          )}
          <div className="pt-2 flex items-center justify-end">
            <button
              type="submit"
              className="cta-primary min-h-[54px] px-8 bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] editorial-transition"
            >
              Begin analysis →
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
