import React from "react";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Navigation from "@/components/navigation";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Juris AI — Cross-Border Legal Counsel & Contract Intelligence",
  description:
    "Authoritative legal counsel, statutory contract analysis, and institutional case advisory across Bangladesh, the United States, and the European Union.",
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
      style={{ ["--font-serif" as string]: "var(--font-sans)" }}
    >
      <body className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E293B] font-sans antialiased overflow-x-hidden selection:bg-[#2563EB]/15 selection:text-[#0F172A]">
        <Navigation />

        <main className="flex-1 w-full max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
          {children}
        </main>

        <footer className="bg-white border-t border-[#E2E8F0] text-[#475569] text-xs py-8 sm:py-10 no-print">
          <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.jpg"
                alt="Juris AI"
                className="w-7 h-7 rounded-lg object-cover border border-[#E2E8F0]"
              />
              <span className="font-bold text-[#0F172A] text-base tracking-tight">
                Juris AI
              </span>
              <span className="text-[#CBD5E1]">|</span>
              <span className="text-[#475569]">Statutory Counsel &amp; Legal Advisory</span>
            </div>
            <div className="font-mono text-xs text-[#64748B]">
              Bangladesh · United States · European Union
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
