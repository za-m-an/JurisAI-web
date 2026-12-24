import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Account Security | Juris AI",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
