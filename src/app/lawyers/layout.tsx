import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Law Firms | Juris AI",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
