import React from "react";
import Wordmark from "@/components/wordmark";

/**
 * Loading screen in Shanta's intro language: quiet canvas, centered
 * wordmark, one olive line drawing itself across, spaced uppercase label.
 * No spinner, no mono terminal text.
 */
export default function LoadingScreen({
  label = "Preparing your workspace",
  full = false,
}: {
  label?: string;
  full?: boolean;
}) {
  return (
    <div
      className={`${full ? "min-h-screen" : "min-h-[62vh]"} flex flex-col items-center justify-center gap-8 px-6`}
      role="status"
      aria-label={label}
    >
      <div className="animate-rise">
        <Wordmark size="lg" />
      </div>
      <div className="w-[min(320px,70vw)]" aria-hidden="true">
        <div className="h-px bg-[var(--line)] overflow-hidden">
          <div className="loading-line h-px bg-[var(--olive)]" />
        </div>
      </div>
      <p className="text-[12px] font-medium uppercase tracking-[0.32em] text-[var(--text-muted)] text-center">
        {label}
      </p>
    </div>
  );
}
