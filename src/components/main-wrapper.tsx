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
    <main className={`mx-auto flex-1 w-full min-w-0 max-w-[1280px] px-4 sm:px-6 lg:px-8 ${isApp?"py-2 sm:py-3":"py-6 sm:py-8"}`}>
      <div className="mx-auto w-full max-w-[1180px] min-w-0">
      {children}
      </div>
    </main>
  );
}
