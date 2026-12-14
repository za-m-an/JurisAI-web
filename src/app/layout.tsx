import React from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import Navigation from "@/components/navigation";
import MainWrapper from "@/components/main-wrapper";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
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
      className={`${plusJakarta.variable} ${ibmPlexMono.variable}`}
      style={{ ["--font-serif" as string]: "var(--font-sans)" }}
    >
      <body className="min-h-screen flex flex-col bg-[#F6F1E7] text-[#171713] font-sans antialiased overflow-x-hidden selection:bg-[#7A7D2E]/20 selection:text-[#101E33]">
        <Navigation />

        <MainWrapper>{children}</MainWrapper>

        <footer className="bg-[#101E33] text-[#F6F1E7] border-t border-[#1B2F4D] no-print">
          <div className="max-w-[1440px] mx-auto px-[clamp(20px,5vw,72px)] py-16 lg:py-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#F6F1E7]/15">
              <div className="md:col-span-5 space-y-4">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logo.jpg"
                    alt="Juris AI"
                    className="w-8 h-8 rounded-[2px] object-cover border border-[#F6F1E7]/20"
                  />
                  <span className="text-xl font-normal tracking-tight text-[#F6F1E7]">
                    Juris AI
                  </span>
                </div>
                <p className="text-sm text-[#F6F1E7]/75 max-w-sm leading-relaxed">
                  Statutory Counsel &amp; Legal Advisory. Cross-border contract intelligence grounded in statutory codes and institutional legal memoranda.
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#A6A84F] pt-2">
                  Bangladesh · United States · European Union
                </p>
              </div>

              <div className="md:col-span-2 space-y-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F6F1E7]/60 font-medium">
                  Product
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link href="/analyze" className="text-[#F6F1E7]/85 hover:text-[#F6F1E7] hover:underline underline-offset-4">
                      Document Analyzer
                    </Link>
                  </li>
                  <li>
                    <Link href="/chat" className="text-[#F6F1E7]/85 hover:text-[#F6F1E7] hover:underline underline-offset-4">
                      Legal Copilot
                    </Link>
                  </li>
                  <li>
                    <Link href="/lawyers" className="text-[#F6F1E7]/85 hover:text-[#F6F1E7] hover:underline underline-offset-4">
                      Law Firms
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-2 space-y-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F6F1E7]/60 font-medium">
                  Account
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link href="/login" className="text-[#F6F1E7]/85 hover:text-[#F6F1E7] hover:underline underline-offset-4">
                      Sign In
                    </Link>
                  </li>
                  <li>
                    <Link href="/register" className="text-[#F6F1E7]/85 hover:text-[#F6F1E7] hover:underline underline-offset-4">
                      Create Account
                    </Link>
                  </li>
                  <li>
                    <Link href="/settings" className="text-[#F6F1E7]/85 hover:text-[#F6F1E7] hover:underline underline-offset-4">
                      Settings
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-3 space-y-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F6F1E7]/60 font-medium">
                  Counsel Notice
                </h3>
                <p className="text-xs text-[#F6F1E7]/70 leading-relaxed">
                  Uploaded and pasted agreements are processed within your private legal workspace. Statutory findings and memoranda should be reviewed by qualified counsel before execution.
                </p>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#F6F1E7]/60">
              <span>© {new Date().getFullYear()} Juris AI. All rights reserved.</span>
              <span className="font-mono text-[11px] tracking-[0.12em]">
                STATUTORY &amp; PRECEDENT GROUNDED
              </span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
