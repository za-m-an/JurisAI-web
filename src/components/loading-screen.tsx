import React from "react";
import Wordmark from "@/components/wordmark";

export default function LoadingScreen({
  label = "Preparing your workspace",
}: {
  label?: string;
  full?: boolean;
}) {
  return (
    <div
      className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-[var(--bg)] px-5 py-8"
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="w-full max-w-[440px] text-center">
        <div className="flex justify-center">
          <Wordmark size="lg" />
        </div>

        <div
          className="mt-8 rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-6 text-left shadow-[0_24px_60px_var(--shadow)] sm:p-7"
          aria-hidden="true"
        >
          <div className="loading-skeleton h-4 w-2/5 rounded-full" />
          <div className="loading-skeleton mt-5 h-3 w-full rounded-full" />
          <div className="loading-skeleton mt-3 h-3 w-11/12 rounded-full" />
          <div className="loading-skeleton mt-3 h-3 w-3/5 rounded-full" />
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[var(--line)] p-4">
              <div className="loading-skeleton h-3 w-3/4 rounded-full" />
              <div className="loading-skeleton mt-3 h-3 w-1/2 rounded-full" />
            </div>
            <div className="rounded-2xl border border-[var(--line)] p-4">
              <div className="loading-skeleton h-3 w-3/4 rounded-full" />
              <div className="loading-skeleton mt-3 h-3 w-1/2 rounded-full" />
            </div>
          </div>
        </div>

        <p className="mt-6 text-[17px] font-medium leading-relaxed text-[var(--text-secondary)]">
          {label}
        </p>
        <div
          className="mx-auto mt-4 h-1 w-[min(280px,80vw)] overflow-hidden rounded-full bg-[var(--surface-selected)]"
          aria-hidden="true"
        >
          <div className="loading-line h-full w-1/2 rounded-full bg-[var(--brass)]" />
        </div>
      </div>
    </div>
  );
}
