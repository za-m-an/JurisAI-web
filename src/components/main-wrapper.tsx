"use client";

import React from "react";
import { usePathname } from "next/navigation";

export default function MainWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isFullBleed = pathname === "/" || pathname.startsWith("/console");

  if (isFullBleed) {
    return <main className="flex-1 w-full">{children}</main>;
  }

  return (
    <main className="flex-1 w-full max-w-[1280px] mx-auto px-[clamp(20px,5vw,48px)] py-8 sm:py-12">
      {children}
    </main>
  );
}
