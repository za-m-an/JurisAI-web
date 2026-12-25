import React from "react";
import { headers } from "next/headers";
import { Poppins, IBM_Plex_Mono } from "next/font/google";
import Navigation from "@/components/navigation";
import MainWrapper from "@/components/main-wrapper";
import SiteFooter from "@/components/site-footer";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

// Shanta Holdings typography: geometric humanist sans, light display
// weights, hierarchy from scale + tracking rather than boldness.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});


export const metadata = {
  title: "Juris AI | Cross-Border Contract Analysis & Legal Information",
  description:
    "Legal information and statutory contract analysis assistance across Bangladesh, the United States, and the European Union.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    apple: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('juris-theme');var p=(s==='light'||s==='dark'||s==='system')?s:'dark';var r=p==='system'?(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):p;document.documentElement.dataset.theme=r;document.documentElement.style.colorScheme=r;var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',r==='dark'?'#0B2E24':'#F3EFE2');}}catch(e){document.documentElement.dataset.theme='dark';document.documentElement.style.colorScheme='dark';}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = headers().get("x-nonce") || undefined;
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${poppins.variable} ${plexMono.variable}`}
      style={{ ["--font-serif" as string]: "var(--font-sans)", colorScheme: "dark" }}
    >
      <head>
        <meta name="theme-color" content="#0B2E24" />
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)] font-sans antialiased overflow-x-hidden">
        <ThemeProvider>
          <Navigation />
          <MainWrapper>{children}</MainWrapper>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
