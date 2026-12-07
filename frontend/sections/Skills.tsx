import { Fragment, type CSSProperties } from "react";
import { skills } from "@/data/skills";
import sectionStyles from "./sections.module.css";
import styles from "./Skills.module.css";

// Skills as a file of import lines: each group is "import { ...skills } from "group";".
// Code punctuation is hidden from screen readers, which hear "Languages: JavaScript, TypeScript, …".
// Hover marquee is CSS-only, not HeroUI Tooltip: its trigger is a focusable role="button" that would add a do-nothing
// tab stop per line, and the logos only repeat names already in the line, so they're decorative.
export function Skills() {
  return (
    <section id="skills" className={sectionStyles.section} aria-labelledby="skills-heading">
      <div className={sectionStyles.sectionInner}>
        <h2 id="skills-heading" className={sectionStyles.h2}>
          {skills.heading}
        </h2>
        <div className={styles.file}>
          <ol className={styles.code}>
            {skills.groups.map((g) => (
              <li key={g.module} className={styles.line}>
                <span className={styles.keyword} aria-hidden="true">
                  import
                </span>{" "}
                <span className={styles.punct} aria-hidden="true">
                  {"{ "}
                </span>
                <span className="sr-only">{g.label}: </span>
                {g.items.map((item, i) => (
                  <Fragment key={item}>
                    <span className={styles.name}>{item}</span>
                    {i < g.items.length - 1 && <span className={styles.punct}>, </span>}
                  </Fragment>
                ))}
                <span className={styles.punct} aria-hidden="true">
                  {" }"}
                </span>{" "}
                <span className={styles.keyword} aria-hidden="true">
                  from
                </span>{" "}
                <span className={styles.string} aria-hidden="true">
                  &quot;{g.module}&quot;
                </span>
                <span className={styles.punct} aria-hidden="true">
                  ;
                </span>
                <span className={styles.marquee} aria-hidden="true">
                  {/* Two copies so the -50% loop is seamless; the second set is dropped with reduced motion. */}
                  <span className={styles.track} style={{ "--count": g.logos.length } as CSSProperties}>
                    {[...g.logos, ...g.logos].map((l, i) => (
                      <span key={i} className={i < g.logos.length ? styles.item : `${styles.item} ${styles.dup}`}>
                        {l.path && (
                          <svg viewBox="0 0 24 24" className={styles.logo} focusable="false">
                            <path d={l.path} />
                          </svg>
                        )}
                        {l.name}
                      </span>
                    ))}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
