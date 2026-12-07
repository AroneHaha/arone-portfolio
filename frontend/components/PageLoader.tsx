"use client";

import { useEffect, useState } from "react";
import LatticeLoader from "./LatticeLoader/LatticeLoader";
import { loader as copy } from "@/data/site";
import styles from "./PageLoader.module.css";

const MIN_MS = 1800; // About two orbits of the loader, so it reads as a loader, not a flash.
const DONE_MS = 1000; // The dots-to-check change (500ms, PageLoader.module.css) plus a beat on "Ready".
const REVEAL_MS = 800;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/*
 * Loader shown on first paint, then the page opens out of the centre as a growing circle.
 * The inline script in app/layout.tsx sets html[data-loading] before paint; without JS the page shows normally.
 */
export function PageLoader() {
  const [status, setStatus] = useState<"working" | "done">("working");
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.hasAttribute("data-loading")) return setGone(true);
    let cancelled = false;

    const loaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((r) => window.addEventListener("load", r, { once: true }));

    (async () => {
      await Promise.all([loaded, document.fonts.ready, wait(MIN_MS - performance.now())]);
      if (cancelled) return;

      const shell = document.getElementById("shell");
      if (!shell || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        html.removeAttribute("data-loading");
        return setGone(true);
      }

      setStatus("done");
      await wait(DONE_MS);
      if (cancelled) return;

      // Circle centred on the viewport (the shell is taller than the screen), big enough to reach its corners.
      const y = window.scrollY + window.innerHeight / 2;
      const r = Math.hypot(window.innerWidth, window.innerHeight) / 2;
      const reveal = shell.animate(
        [{ clipPath: `circle(0px at 50% ${y}px)` }, { clipPath: `circle(${r}px at 50% ${y}px)` }],
        { duration: REVEAL_MS, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" },
      );
      await reveal.finished;
      html.removeAttribute("data-loading");
      reveal.cancel();
      setGone(true);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (gone) return null;

  return (
    <div className={styles.overlay}>
      <LatticeLoader
        status={status}
        label={copy.label}
        doneLabel={copy.done}
        pattern="orbit"
        grid={3}
        shape="round"
        color="var(--accent)"
        cellSize={8}
        gap={3}
        fontSize={15}
        showTimer={false}
        className={styles.loader}
      />
    </div>
  );
}
