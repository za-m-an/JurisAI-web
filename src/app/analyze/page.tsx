"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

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

  if (loadingAuth) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
          Loading Document Analyzer...
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div className="space-y-2 border-b border-[var(--line)] pb-6">
        <span className="text-xs font-medium text-[var(--olive)]">
          Statutory legal review
        </span>
        <h1 className="text-3xl sm:text-4xl font-light text-[var(--text)]">
          Document Analyzer
        </h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-2xl">
          Upload a legal agreement, select the governing law for your jurisdiction,
          and provide any additional case context for a comprehensive statutory review.
        </p>
      </div>

      {analyzing ? (
        <div className="glass-vellum rounded-[4px] p-8 sm:p-10 space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-medium text-[var(--olive)]">
              Review in progress
            </span>
            <h2 className="text-2xl font-light text-[var(--text)]">
              Examining Your Legal Document
            </h2>
          </div>

          <div className="space-y-4 pt-2">
            {AGENT_STEPS.map((step, idx) => {
              const isDone = idx < activeStep;
              const isCurrent = idx === activeStep;
              return (
                <div
                  key={step.title}
                  className={`p-4 rounded-[4px] border editorial-transition flex items-start gap-4 ${
                    isCurrent
                      ? "border-[var(--olive)] bg-[var(--surface-raised)]"
                      : isDone
                      ? "border-[var(--line)] bg-[var(--bg)]"
                      : "border-[var(--line)] bg-[var(--surface)] opacity-55"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono shrink-0 mt-0.5 tabular-nums ${
                      isDone
                        ? "bg-[#166534] text-white"
                        : isCurrent
                        ? "bg-[var(--surface-selected)] text-[var(--text)] border border-[var(--olive)] font-semibold"
                        : "bg-[var(--bg)] border border-[var(--line)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {isDone ? "✓" : `0${idx + 1}`}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text)]">{step.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="vellum-card rounded-[4px] p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-3.5 rounded-[4px] bg-[var(--risk-high-bg)] border border-[var(--risk-high-text)]/30 text-[var(--risk-high-text)] text-xs font-medium">
              {error}
            </div>
          )}

          {/* 1. Governing Law Selection */}
          <div className="space-y-2">
            <span id="gov-law-label" className="block text-xs font-medium text-[var(--text)]">
              1. Select Governing Law
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="radiogroup" aria-labelledby="gov-law-label">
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
                  className={`p-3.5 min-h-[44px] rounded-[4px] border text-left editorial-transition ${
                    governingLaw === law.code
                      ? "border-[var(--olive)] bg-[var(--surface-selected)]"
                      : "border-[var(--line)] bg-[var(--surface-raised)] hover:bg-[var(--surface-hover)]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--text)]">{law.title}</span>
                    <span className="text-xs font-mono px-1.5 py-0.5 rounded-[2px] bg-[var(--surface)] border border-[var(--line)] text-[var(--olive)]">
                      {law.code}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 leading-snug">{law.sub}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Document Upload or Paste */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="block text-xs font-medium text-[var(--text)]">
                2. Upload Document or Paste Clauses
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setInputMode("text");
                    setFile(null);
                    setText(
                      "COMMERCIAL SUPPLY AND DISTRIBUTION AGREEMENT (SAMPLE)\n\n" +
                      "Clause 1 — Governing Law: This Agreement shall be governed by the Laws of Bangladesh.\n" +
                      "Clause 2 — Exclusivity & Pricing: Distributor shall exclusively purchase from Supplier for 10 years and shall not resell below Supplier's minimum price list.\n" +
                      "Clause 3 — Post-Termination Restraint: Upon termination, Distributor and its directors shall not engage in any competing business anywhere in Bangladesh for 5 years.\n" +
                      "Clause 4 — Stipulated Penalty: Any delayed payment incurs 3% monthly compound penalty plus immediate forfeiture of 24 months' advance deposit regardless of actual loss.\n" +
                      "Clause 5 — Limitation of Claims: Any claim by Distributor must be brought within 60 days or be permanently extinguished."
                    );
                  }}
                  className="min-h-[38px] px-3 py-1 rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface-raised)] hover:bg-[var(--surface-hover)] text-xs font-mono text-[var(--olive)] editorial-transition"
                >
                  Use sample agreement
                </button>
                <div className="inline-flex rounded-[4px] border border-[var(--line)] bg-[var(--bg)] p-0.5">
                  <button
                    type="button"
                    aria-pressed={inputMode === "file"}
                    onClick={() => setInputMode("file")}
                    className={`min-h-[36px] px-3 py-1 rounded-[2px] text-xs font-medium editorial-transition ${
                      inputMode === "file" ? "bg-[var(--surface-selected)] text-[var(--text)]" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    Upload File
                  </button>
                  <button
                    type="button"
                    aria-pressed={inputMode === "text"}
                    onClick={() => setInputMode("text")}
                    className={`min-h-[36px] px-3 py-1 rounded-[2px] text-xs font-medium editorial-transition ${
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
                className={`border-2 border-dashed rounded p-8 text-center editorial-transition ${
                  dragging
                    ? "border-[var(--olive)] bg-[var(--surface-raised)]"
                    : "border-[var(--line)] bg-[var(--bg)] hover:border-[var(--line)]"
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
                  <div className="mx-auto w-10 h-10 rounded-full bg-[var(--surface)] border border-[var(--line)] flex items-center justify-center text-[var(--text)]">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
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
                          className="min-h-[36px] px-3 py-1 rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-mono text-[var(--risk-high-text)] editorial-transition"
                        >
                          Remove file
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium text-[var(--text)]">
                        Click to select or drag and drop your contract
                      </p>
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
                  className="w-full px-4 py-3 rounded border border-[var(--line)] bg-[var(--bg)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--olive)] focus:bg-[var(--surface)] editorial-transition"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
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
          <div className="space-y-2">
            <label htmlFor="extraContext" className="block text-xs font-medium text-[var(--text)]">
              3. Extra Case Context &amp; Instructions <span className="text-[var(--text-secondary)] font-normal">(Optional)</span>
            </label>
            <textarea
              id="extraContext"
              rows={3}
              value={extraContext}
              onChange={(e) => setExtraContext(e.target.value)}
              placeholder="Describe your position (e.g., 'We are the distributor negotiating termination penalties and non-compete limits') or highlight specific clauses of concern..."
              className="w-full px-4 py-3 rounded border border-[var(--line)] bg-[var(--bg)] text-sm text-[var(--text)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--olive)] focus:bg-[var(--surface)] editorial-transition"
            />
          </div>

          <div className="pt-2 flex items-center justify-end">
            <button
              type="submit"
              className="px-6 py-3 rounded bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] font-semibold text-sm font-medium editorial-transition shadow-sm"
            >
              Begin Legal Analysis
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
