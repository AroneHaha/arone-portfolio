import { site } from "@/data/site";
import styles from "./shell.module.css";

// From scratch: decorative window title; no HeroUI component is a window title bar.
export function TitleBar() {
  return (
    <div className={styles.titleBar} aria-hidden="true">
      {site.folder}
    </div>
  );
}
