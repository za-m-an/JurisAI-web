"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export type ThemePreference = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

const STORAGE_KEY = "juris-theme";

interface ThemeContextValue {
  preference: ThemePreference;
  resolved: ResolvedTheme;
  setPreference: (pref: ThemePreference) => void;
  cycleTheme: () => void;
  toggleThemeAt: (x: number, y: number) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  preference: "dark",
  resolved: "dark",
  setPreference: () => {},
  cycleTheme: () => {},
  toggleThemeAt: () => {},
});

function resolveTheme(pref: ThemePreference): ResolvedTheme {
  if (pref === "light") return "light";
  if (pref === "dark") return "dark";
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  return "dark";
}

function applyThemeToDom(resolved: ResolvedTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = resolved;
  root.style.colorScheme = resolved;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", resolved === "dark" ? "#0B2E24" : "#F3EFE2");
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>("dark");
  const [resolved, setResolved] = useState<ResolvedTheme>("dark");

  const applyPref = useCallback((pref: ThemePreference, persist = true) => {
    setPreferenceState(pref);
    const res = resolveTheme(pref);
    setResolved(res);
    applyThemeToDom(res);
    if (persist && typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, pref);
      } catch {
        // Ignore storage quota / private mode errors
      }
    }
  }, []);

  useEffect(() => {
    let initial: ThemePreference = "dark";
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark" || saved === "system") {
        initial = saved;
      }
    } catch {
      initial = "dark";
    }
    applyPref(initial, false);

    const media = window.matchMedia("(prefers-color-scheme: light)");
    const onMediaChange = () => {
      try {
        const cur = window.localStorage.getItem(STORAGE_KEY);
        if (cur === "system") {
          const r = resolveTheme("system");
          setResolved(r);
          applyThemeToDom(r);
        }
      } catch {}
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const next =
          e.newValue === "light" || e.newValue === "dark" || e.newValue === "system"
            ? e.newValue
            : "dark";
        applyPref(next, false);
      }
    };

    media.addEventListener("change", onMediaChange);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onMediaChange);
      window.removeEventListener("storage", onStorage);
    };
  }, [applyPref]);

  const setPreference = useCallback((pref: ThemePreference) => applyPref(pref, true), [applyPref]);

  const cycleTheme = useCallback(() => {
    const order: ThemePreference[] = ["dark", "light", "system"];
    const next = order[(order.indexOf(preference) + 1) % order.length];
    applyPref(next, true);
  }, [preference, applyPref]);

  const toggleThemeAt = useCallback((x: number, y: number) => {
    const next: ThemePreference = resolved === "dark" ? "light" : "dark";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (reduced || !doc.startViewTransition) { applyPref(next, true); return; }
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = doc.startViewTransition(() => applyPref(next, true));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 720, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(() => {});
  }, [resolved, applyPref]);

  return (
    <ThemeContext.Provider value={{ preference, resolved, setPreference, cycleTheme, toggleThemeAt }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
