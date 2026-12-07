"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@heroui/react";
import { about } from "@/data/about";
import styles from "./PortraitGreeting.module.css";

// Clicks closer together than this count as one streak; the bubble also hides this long after the last click.
const STREAK_MS = 1800;

// The About portrait as a button: each click in a streak pops a speech bubble with the next greeting,
// and from the 4th click on it gives up ("bruh..").
export function PortraitGreeting({ className }: { className?: string }) {
  const [count, setCount] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function greet() {
    setCount((c) => c + 1);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCount(0), STREAK_MS);
  }

  const message = count === 0 ? null : (about.greetings[count - 1] ?? about.greetingTooMany);

  return (
    <div className={`${styles.wrap} ${className ?? ""}`}>
      {/* role="status" stays mounted so screen readers announce each new greeting. */}
      <span role="status" className={styles.live}>
        {message && (
          // key re-mounts the bubble so it pops again on every click.
          <span key={count} className={styles.bubble}>
            {message}
          </span>
        )}
      </span>
      <Button variant="ghost" onPress={greet} className={styles.button}>
        <Image src={about.portrait} alt={about.portraitAlt} className={styles.image} sizes="320px" placeholder="blur" />
        <span className="sr-only">{about.portraitAction}</span>
      </Button>
    </div>
  );
}
