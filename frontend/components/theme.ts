"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY } from "./theme-script";

export type Theme = "dark" | "light";

// The theme lives on <html data-theme>: set before first paint by themeScript (theme-script.ts), changed by setTheme.

const subscribe = (onChange: () => void) => {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
};
const read = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

// Canvas parts (hero name, card light) need real colours, so they re-read the tokens when this changes.
export const useTheme = () => useSyncExternalStore(subscribe, read, (): Theme => "dark");

export function setTheme(theme: Theme) {
  const html = document.documentElement;
  html.dataset.theme = theme;
  html.classList.toggle("dark", theme === "dark"); // HeroUI's own palette follows the "dark" class
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage blocked (private mode): the choice just isn't remembered.
  }
}

// Same circle as the page-load reveal (PageLoader.tsx), but growing out of the point that was pressed.
const REVEAL_MS = 800;

// The new theme spreads out from `from` (viewport px) over a snapshot of the old one (View Transitions API).
// Browsers without it, and reduced motion, just switch.
export function switchTheme(theme: Theme, from: { x: number; y: number }) {
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return setTheme(theme);
  }
  const r = Math.hypot(Math.max(from.x, innerWidth - from.x), Math.max(from.y, innerHeight - from.y));
  // HeroUI's base.css sets :root { view-transition-name: none }, which leaves no root snapshot to clip
  // (the switch was instant). Name it only for this transition, so the page stays interactive otherwise.
  const html = document.documentElement;
  html.style.viewTransitionName = "root";
  const transition = document.startViewTransition(() => setTheme(theme));
  transition.finished.finally(() => html.style.removeProperty("view-transition-name"));
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${from.x}px ${from.y}px)`, `circle(${r}px at ${from.x}px ${from.y}px)`] },
      { duration: REVEAL_MS, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
}
