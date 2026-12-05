import React from "react";
import { Newsreader, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import Navigation from "@/components/navigation";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: false,
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
      className={`${newsreader.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#0D0E18] text-[#F2EFE9] font-sans antialiased overflow-x-hidden selection:bg-[#D6A86E]/25 selection:text-[#F2EFE9]">
        <Navigation />

        <main className="flex-1 w-full max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
          {children}
        </main>

        <footer className="bg-[#090A12] border-t border-white/[0.08] text-[#A9AEC2] text-xs py-8 sm:py-10 no-print">
          <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.jpg"
                alt="Juris AI"
                className="w-6 h-6 rounded-md object-cover border border-[#D6A86E]/35"
              />
              <span className="font-serif font-normal text-[#F2EFE9] text-base tracking-tight">
                Juris AI
              </span>
              <span className="text-white/15">|</span>
              <span className="text-[#A9AEC2]">Statutory Counsel &amp; Legal Advisory</span>
            </div>
            <div className="font-mono text-xs text-[#858BA3]">
              Bangladesh · United States · European Union
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
