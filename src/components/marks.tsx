import React from "react";

/**
 * Original Juris AI tool marks, drawn for this product.
 * No icon set, no stock sign, no document, magnifier, chat bubble,
 * scales, gavel, robot or sparkle clichés.
 *
 * AnalyzerMark, the Evidence Prism: three folded planes of a clause
 * turned in the light, a brass aperture where the risk shows through,
 * and one terracotta notch on the fold that does not sit flat.
 *
 * CopilotMark, the Counsel Orbit: two voices arcing around the pillar
 * core of the Juris J, conversation implied by orbit, never a bubble.
 */

export function AnalyzerMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true" focusable="false">
      {/* left folded plane, wider, catching the light */}
      <path d="M28 5 7 14v17l13 12 4-20Z" fill="currentColor" opacity="0.18" />
      {/* right folded plane, narrower, in shade */}
      <path d="M28 5l14 11v18L20 43l4-20Z" fill="currentColor" opacity="0.07" />
      {/* prism outline and asymmetric folds */}
      <path
        d="M28 5 42 16v18L20 43 7 31V14L28 5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M7 14l17 9 18-7M24 23l-4 20" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      {/* brass aperture, the opening the finding shines through */}
      <path d="M24 9.5 31 17l-7 7.5L17 17Z" fill="var(--brass)" />
      {/* risk notch on the fold that will not lie flat */}
      <path d="M42 24l-5.4 3L42 30Z" fill="var(--risk, #D96C4A)" />
    </svg>
  );
}

export function CopilotMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true" focusable="false">
      {/* first voice, arcing over the pillar */}
      <path
        d="M9.5 30.5A16.5 16.5 0 0 1 33 9.8"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* second voice, answering under it */}
      <path
        d="M38.5 17.5A16.5 16.5 0 0 1 15 38.2"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* pillar core, echoing the Juris J */}
      <path d="M18.5 15h11" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" />
      <path
        d="M26.5 15v13.5c0 3.4-2.4 5.5-5.8 5.5-1.8 0-3.2-.7-4.1-1.9"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="square"
      />
      {/* the two voices as nodes on the orbit */}
      <circle cx="35.6" cy="11.4" r="3.1" fill="var(--brass)" />
      <circle cx="12.4" cy="36.6" r="3.1" fill="currentColor" />
    </svg>
  );
}

/** Circular medallion wrapper used on cards and page headers. */
export function MarkMedallion({
  kind,
  className = "h-12 w-12",
}: {
  kind: "analyzer" | "copilot";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full border border-[var(--brass)] bg-[var(--bg-deep)] text-[var(--text)] ${className}`}
    >
      {kind === "analyzer" ? <AnalyzerMark className="h-[72%] w-[72%]" /> : <CopilotMark className="h-[72%] w-[72%]" />}
    </span>
  );
}

/** Small original row marks for the drawer, same hand, same geometry. */
export function RowMark({ kind, className = "h-5 w-5" }: { kind: "dashboard" | "firms" | "chambers" | "admin" | "settings" | "signout"; className?: string }) {
  const common = { viewBox: "0 0 48 48", className, fill: "none", "aria-hidden": true, focusable: false } as const;
  if (kind === "dashboard")
    return (<svg {...common}><path d="M10 38V20l14-10 14 10v18" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /><path d="M24 20l6 7-6 7-6-7Z" fill="var(--brass)" /></svg>);
  if (kind === "firms")
    return (<svg {...common}><path d="M8 14h32M12 14v20M24 14v20M36 14v20M8 38h32" stroke="currentColor" strokeWidth="3" strokeLinecap="square" /><circle cx="24" cy="8" r="3" fill="var(--brass)" /></svg>);
  if (kind === "chambers")
    return (<svg {...common}><path d="M12 40V22a12 12 0 0 1 24 0v18" stroke="currentColor" strokeWidth="3" /><path d="M20 40V26a4 4 0 0 1 8 0v14" stroke="var(--brass)" strokeWidth="3" /></svg>);
  if (kind === "admin")
    return (<svg {...common}><path d="M24 6l14 5v12c0 10-6 16-14 19C16 39 10 33 10 23V11Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /><path d="M24 16l4.5 6L24 28l-4.5-6Z" fill="var(--brass)" /></svg>);
  if (kind === "settings")
    return (<svg {...common}><circle cx="24" cy="24" r="7" stroke="currentColor" strokeWidth="3" /><path d="M24 6v8M24 34v8M6 24h8M34 24h8M11 11l6 6M31 31l6 6M37 11l-6 6M17 31l-6 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>);
  return (<svg {...common}><path d="M30 10H14v28h16M22 24h18M34 16l8 8-8 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>);
}
