"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import StarBorder from "./StarBorder/StarBorder";
import { useTheme } from "./theme";
import styles from "./ProjectHighlight.module.css";

export const HIGHLIGHT_EVENT = "project:highlight";

type Look = { color: string; radius: number };

// Wraps a repo card. When its explorer file is clicked (HIGHLIGHT_EVENT with this id), StarBorder (React Bits,
// by request) sends one light lap around the card's border. Colour and radius come from --accent / --radius-card,
// since the canvas needs real values.
export function ProjectHighlight({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [look, setLook] = useState<Look | null>(null);
  const [trigger, setTrigger] = useState(0);
  const theme = useTheme();

  useEffect(() => {
    if (ref.current) {
      const css = getComputedStyle(ref.current);
      setLook({ color: css.getPropertyValue("--accent").trim(), radius: parseFloat(css.getPropertyValue("--radius-card")) });
    }
    const onHighlight = (e: Event) => {
      if ((e as CustomEvent<string>).detail === id) setTrigger((t) => t + 1);
    };
    window.addEventListener(HIGHLIGHT_EVENT, onHighlight);
    return () => window.removeEventListener(HIGHLIGHT_EVENT, onHighlight);
  }, [id, theme]); // re-read --accent when the theme flips

  return (
    <div ref={ref} id={id} className={styles.slot}>
      {look ? (
        <StarBorder
          as="div"
          className={styles.wrap}
          idle="hidden"
          trigger={trigger}
          hover="none"
          clickPulse={false}
          theme={theme}
          color={look.color}
          radius={look.radius}
          thickness={1}
          trailLength={0.3}
          glow={0.6}
          backgroundColor="transparent"
          borderColor="transparent"
        >
          {children}
        </StarBorder>
      ) : (
        children
      )}
    </div>
  );
}
