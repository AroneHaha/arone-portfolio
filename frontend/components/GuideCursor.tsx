"use client";

import { useEffect, useRef, useState } from "react";
import { guideTour } from "@/data/site";
import styles from "./GuideCursor.module.css";

const START_MS = 700; // pause after the page reveal before the cursor appears
const MOVE_MS = 1100; // glide between targets
const HOLD_MS = 2600; // how long each label stays up
const FADE_MS = 400;
const POINT_INSET = 64; // px into the explorer row, so the tip lands on the name, past its icon

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Resolves once PageLoader has removed html[data-loading] (immediately if it never set it).
function loaderGone() {
  const html = document.documentElement;
  return new Promise<void>((resolve) => {
    if (!html.hasAttribute("data-loading")) return resolve();
    const mo = new MutationObserver(() => {
      if (!html.hasAttribute("data-loading")) {
        mo.disconnect();
        resolve();
      }
    });
    mo.observe(html, { attributes: true, attributeFilter: ["data-loading"] });
  });
}

// From scratch: a one-time guided tour (by request). HeroUI has nothing like an animated pointer.
// A second cursor glides from the screen centre to each explorer target (data-guide), shows a label, then fades away.
// X and Y run on different easings so the path arcs like a hand-moved mouse. Decorative: aria-hidden, no pointer events.
export function GuideCursor() {
  const [label, setLabel] = useState<{ step: number; text: string; flip: boolean } | null>(null);
  const [done, setDone] = useState(false);
  const xRef = useRef<HTMLDivElement>(null);
  const yRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Explorer is hidden at <= 820px, so there's nothing to point at; reduced motion skips it. The cursor just stays invisible.
    if (window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 820px)").matches) return;
    let cancelled = false;

    (async () => {
      await loaderGone();
      await wait(START_MS);
      const x = xRef.current;
      const y = yRef.current;
      if (cancelled || !x || !y) return;

      let px = window.innerWidth / 2;
      let py = window.innerHeight / 2;
      x.style.transform = `translateX(${px}px)`;
      y.style.transform = `translateY(${py}px)`;
      await x.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE_MS, fill: "forwards" }).finished;

      for (const [step, s] of guideTour.entries()) {
        const el = document.querySelector(`[data-guide="${s.target}"]`);
        if (cancelled) return;
        if (!el) continue;
        const r = el.getBoundingClientRect();
        const tx = r.left + POINT_INSET;
        const ty = r.top + r.height / 2;
        setLabel(null);
        const opts = { duration: MOVE_MS, fill: "forwards" } as const;
        await Promise.all([
          x.animate([{ transform: `translateX(${px}px)` }, { transform: `translateX(${tx}px)` }], {
            ...opts,
            easing: "cubic-bezier(0.3, 0, 0.2, 1)",
          }).finished,
          y.animate([{ transform: `translateY(${py}px)` }, { transform: `translateY(${ty}px)` }], {
            ...opts,
            easing: "cubic-bezier(0.6, 0, 0.4, 1)",
          }).finished,
        ]);
        if (cancelled) return;
        px = tx;
        py = ty;
        // Targets on the right half (the chatbot button) get the label on the pointer's left, so it stays on screen.
        setLabel({ step, text: s.text, flip: tx > window.innerWidth / 2 });
        await wait(HOLD_MS);
      }

      if (cancelled) return;
      setLabel(null);
      await x.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_MS, fill: "forwards" }).finished;
      if (!cancelled) setDone(true);
    })().catch(() => {}); // animations reject when the component unmounts mid-tour

    return () => {
      cancelled = true;
    };
  }, []);

  if (done) return null;

  return (
    <div ref={xRef} className={styles.x} aria-hidden="true">
      <div ref={yRef}>
        <svg viewBox="0 0 24 24" className={styles.pointer} focusable="false">
          <path d="M3 2.5 20 10l-7.2 2.1L9.6 20 3 2.5Z" />
        </svg>
        {label && (
          <span key={label.step} className={`${styles.label} ${label.flip ? styles.flip : ""}`}>
            {label.text}
          </span>
        )}
      </div>
    </div>
  );
}
