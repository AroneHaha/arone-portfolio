import { Chip } from "@heroui/react";
import styles from "./Pill.module.css";

// HeroUI Chip themed as the 999px outline pill (CLAUDE.md 7.2), shared by repo cards and skills.
export function Pill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <Chip className={`${styles.pill} ${className}`}>{children}</Chip>;
}
