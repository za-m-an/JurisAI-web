"use client";

import React from "react";
import { usePathname } from "next/navigation";

export default function MainWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isConsole = pathname.startsWith("/console");
  const isFullBleed = pathname === "/";
  const isApp = ["/dashboard","/chat","/analyze","/analyses","/lawyers","/settings"].some(p=>pathname===p||pathname.startsWith(p+"/"));

  if (isConsole) {
    return <div className="flex-1 w-full">{children}</div>;
  }
  if (isFullBleed) {
    return <main className="flex-1 w-full">{children}</main>;
  }

  return (
    <main className={`flex-1 w-full min-w-0 px-4 py-6 sm:px-6 sm:py-8 lg:px-10 ${isApp ? "lg:ml-[var(--rail,340px)] lg:w-[calc(100%-var(--rail,340px))]" : "max-w-[1280px] mx-auto"}`}>
      <div className="mx-auto w-full max-w-[1180px] min-w-0">
      {children}
      </div>
    </main>
  );
}
