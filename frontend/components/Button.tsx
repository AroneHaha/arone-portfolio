"use client";

import { Link, buttonVariants } from "@heroui/react";
import { playClick, playHover } from "./sound";
import styles from "./Button.module.css";

// Navigating buttons are links (CLAUDE.md 7.1): HeroUI Link styled with HeroUI's buttonVariants, themed to our tokens.
// For actions, use HeroUI <Button> with the same styles[variant] class.
export function ButtonLink({
  href,
  variant = "secondary",
  download,
  sound = false,
  children,
}: {
  href: string;
  variant?: "primary" | "secondary";
  download?: boolean;
  sound?: boolean; // test: blip on hover and press (sound.ts)
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      download={download}
      onHoverStart={sound ? playHover : undefined}
      onPress={sound ? playClick : undefined}
      className={`${buttonVariants({ variant })} ${styles.button} ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}
