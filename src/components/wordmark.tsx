import React from "react";

/**
 * Juris AI wordmark, typographic, no generic AI logo image.
 * Pillar J mark (concept 03, chosen by the user)
 * beside "Juris" in light weight and "AI" in semibold.
 */
export function LogoMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <span className={`inline-grid shrink-0 place-items-center rounded-full border-[1.5px] border-[var(--brass)] bg-[var(--bg-deep)] ${className}`} aria-hidden="true">
    <svg viewBox="0 0 36 36" className="h-[78%] w-[78%]" fill="none">
      {/* Pillar J, courthouse column: capital bars over a hooked stem */}
      <path d="M8 5h20M8 9.5h20" stroke="var(--olive)" strokeWidth="2.4" strokeLinecap="square" />
      <path d="M21 9.5v15c0 4.4-3.1 7-7.4 7-2.2 0-4-.8-5.1-2.2" stroke="var(--olive)" strokeWidth="2.4" strokeLinecap="square" />
      <path d="M15.5 9.5v13" stroke="var(--olive)" strokeWidth="1.4" strokeLinecap="square" opacity="0.65" />
    </svg>
    </span>
  );
}

export default function Wordmark({
  size = "md",
  sub,
}: {
  size?: "sm" | "md" | "lg";
  sub?: string;
}) {
  const text =
    size === "lg" ? "text-[34px]" : size === "sm" ? "text-[19px]" : "text-[24px] lg:text-[27px]";
  const mark = size === "lg" ? "w-12 h-12" : size === "sm" ? "w-9 h-9" : "w-10 h-10 lg:w-11 lg:h-11";
  return (
    <span className="inline-flex min-w-0 items-center gap-2.5 align-middle">
      <LogoMark className={mark} />
      <span className="min-w-0 leading-none">
        <span className={`block ${text} tracking-[-0.01em] text-[var(--text)] whitespace-nowrap`}>
          <span className="font-normal">Juris</span>{" "}
          <span className="font-semibold text-[var(--olive)]">AI</span>
        </span>
        {sub && (
          <span className="block mt-[6px] text-[12px] font-medium uppercase tracking-[0.34em] text-[var(--text-muted)]">
            {sub}
          </span>
        )}
      </span>
    </span>
  );
}
