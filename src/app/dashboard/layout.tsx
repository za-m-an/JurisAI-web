import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Chambers Overview | Juris AI",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
