import { EducationViews } from "@/components/EducationViews";
import styles from "./sections.module.css";

export function Education() {
  return (
    <section id="education" className={styles.section} aria-labelledby="education-heading">
      {/* The "Education" heading lives in EducationViews: it slides away with the main view. */}
      <div className={styles.sectionInner}>
        <EducationViews />
      </div>
    </section>
  );
}
