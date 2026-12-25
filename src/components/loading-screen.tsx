import React from "react";
import Link from "next/link";
import Wordmark from "@/components/wordmark";
export default function LoadingScreen({ label = "Preparing your workspace", full = false }: { label?: string; full?: boolean }) {
  return (
    <div className={`${full ? "min-h-screen" : "min-h-[42vh]"} flex flex-col items-center justify-center gap-5 px-6 py-10`} role="status" aria-label={label}>
      <Wordmark size="lg" />
      <div className="w-[min(420px,90vw)]" aria-hidden="true">
        <div className="skeleton-bar h-2 w-full" />
      </div>
      <p className="text-[19px] font-medium text-[var(--text-secondary)] text-center">{label}</p>
      <Link href="/" className="cta-secondary">Back to home</Link>
    </div>
  );
}
