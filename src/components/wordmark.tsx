import React from "react";

/**
 * Juris AI wordmark — typographic, no generic AI logo image.
 * Olive line-mark (three strokes, echoing Shanta's mark language)
 * beside "Juris" in light weight and "AI" in semibold.
 */
export function LogoMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true" fill="none">
      <rect x="1" y="1" width="34" height="34" stroke="var(--olive)" strokeWidth="1.5" />
      <path d="M9 12h18M9 18h13M9 24h8" stroke="var(--olive)" strokeWidth="2.5" strokeLinecap="square" />
    </svg>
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
  const mark = size === "lg" ? "w-12 h-12" : size === "sm" ? "w-8 h-8" : "w-10 h-10 lg:w-11 lg:h-11";
  return (
    <span className="inline-flex items-center gap-3.5">
      <LogoMark className={mark} />
      <span className="leading-none">
        <span className={`block ${text} tracking-[-0.01em] text-[var(--text)] whitespace-nowrap`}>
          <span className="font-light">Juris</span>{" "}
          <span className="font-semibold text-[var(--olive)]">AI</span>
        </span>
        {sub && (
          <span className="block mt-[6px] text-[10px] font-medium uppercase tracking-[0.34em] text-[var(--text-muted)]">
            {sub}
          </span>
        )}
      </span>
    </span>
  );
}
