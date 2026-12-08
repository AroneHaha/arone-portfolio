"use client";

import { useEffect, useRef, useState } from "react";
import TechText from "./TechText/TechText";
import { useTheme } from "./theme";
import styles from "./HeroName.module.css";

type Metrics = { fontSize: number; letterSpacing: number; inset: number; accent: string };

// TechText (React Bits, by request instead of plain text) draws on a canvas, which needs px values and real
// colours, so they are read from the hero's CSS (--fs-hero, --ls-hero, --space-6, --accent) and kept in sync on resize.
export function HeroName({ name }: { name: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const theme = useTheme();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => {
      const css = getComputedStyle(el);
      setMetrics({
        fontSize: parseFloat(css.fontSize),
        letterSpacing: parseFloat(css.getPropertyValue("--ls-hero")),
        inset: parseFloat(css.getPropertyValue("--space-6")),
        accent: css.getPropertyValue("--accent").trim(),
      });
    };
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, [theme]); // re-read --accent when the theme flips

  return (
    <>
      <span className="sr-only">{name}</span>
      <span ref={ref} className={styles.canvas}>
        {metrics && (
          <TechText
            text={name}
            align="left"
            fontWeight={600}
            fontSize={metrics.fontSize}
            letterSpacing={metrics.letterSpacing}
            inset={metrics.inset}
            accentColor={metrics.accent}
            reveal="letter"
            dashLength={2}
            dashGap={2}
            specks={15}
            intro="none"
            clickKick={false}
            guides={false}
            speed={0.5}
            bounce={0.1}
          />
        )}
      </span>
    </>
  );
}
