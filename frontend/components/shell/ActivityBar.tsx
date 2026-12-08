import { sections, type SectionId } from "@/data/site";
import { icons } from "../icons";
import styles from "./shell.module.css";

// Decorative by request: icons only show the current section (the explorer and tabs do the navigating),
// so it is plain non-focusable markup hidden from assistive tech.
export function ActivityBar({ active }: { active: SectionId | null }) {
  return (
    <div className={styles.activityBar} aria-hidden="true">
      {sections.map((s) => {
        const Icon = icons[s.icon];
        return (
          <span key={s.id} className={`${styles.activityIcon} ${s.id === active ? styles.activityCurrent : ""}`}>
            <Icon />
          </span>
        );
      })}
    </div>
  );
}
