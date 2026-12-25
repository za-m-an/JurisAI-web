import React from "react";
import Link from "next/link";
import Wordmark from "@/components/wordmark";
export default function LoadingScreen({ label = "Preparing your workspace", full = false }: { label?: string; full?: boolean }) {
  return (
    <div className={`${full ? "min-h-screen" : "min-h-[62vh]"} flex flex-col items-center justify-center gap-7 px-6 py-16`} role="status" aria-label={label}>
      <Wordmark size="lg" />
      <div className="w-[min(560px,90vw)] space-y-4" aria-hidden="true">
        <div className="skeleton-bar h-5 w-2/3" />
        <div className="skeleton-bar h-5 w-full" />
        <div className="skeleton-bar h-5 w-1/2" />
      </div>
      <p className="text-[19px] font-medium text-[var(--text-secondary)] text-center">{label}</p>
      <Link href="/" className="cta-secondary">Back to home</Link>
    </div>
  );
}
