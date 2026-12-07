import { PortraitGreeting } from "@/components/PortraitGreeting";
import { about } from "@/data/about";
import styles from "./sections.module.css";

export function About() {
  return (
    <section id="about" className={`${styles.section} ${styles.about}`} aria-labelledby="about-heading">
      <div className={`${styles.sectionInner} ${styles.aboutRow}`}>
        <div className={styles.aboutCopy}>
          <h2 id="about-heading" className={styles.h2}>
            {about.heading}
          </h2>
          <p className={styles.aboutText}>{about.body}</p>
        </div>
        <PortraitGreeting className={styles.portrait} />
      </div>
    </section>
  );
}
