import { education } from "@/data/education";
import { Button, Link } from "@heroui/react";
import { OpenIcon } from "@/components/icons";
import styles from "./sections.module.css";

export function Education() {
  const e = education;

  return (
    <section id="education" className={styles.section} aria-labelledby="education-heading">
      <div className={styles.sectionInner}>
        <h2 id="education-heading" className={styles.h2}>
          {e.heading}
        </h2>
        <div className={styles.eduGrid}>
          <div>
            <p className={styles.degree}>{e.degree}</p>
            <p className={styles.muted}>
              {e.school}, {e.years}
            </p>
            <h3 className={`${styles.h3} ${styles.eduSub}`}>{e.courseworkLabel}</h3>
            {/* Same ledger rhythm as the certifications, without the interaction, so both columns line up. */}
            <ul className={styles.ledger}>
              {e.coursework.map((c) => (
                <li key={c} className={styles.course}>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={styles.h3}>{e.certificationsHeading}</h3>
            {/* Ledger: issuer in a mono column, the certificate beside it.
                A row with an href is a real link to the badge (new tab).
                shortcut: rows without one are HeroUI Buttons with hover/press feedback only (by request); add an href once the certificate is online. */}
            <ul className={styles.ledger}>
              {e.certifications.map((c) => {
                const row = (
                  <>
                    <span className={styles.issuer}>{c.issuer}</span>
                    <span className={styles.certTitle}>{c.title}</span>
                    <span className={styles.certIcon}>
                      <OpenIcon size={16} strokeWidth={1.8} />
                    </span>
                  </>
                );
                return (
                  <li key={c.title}>
                    {c.href ? (
                      <Link href={c.href} target="_blank" rel="noopener noreferrer" className={styles.cert}>
                        {row}
                      </Link>
                    ) : (
                      <Button variant="ghost" className={styles.cert}>
                        {row}
                      </Button>
                    )}
                  </li>
                );
              })}
            </ul>
            <h3 className={`${styles.h3} ${styles.eduSub}`}>{e.languagesHeading}</h3>
            <p className={styles.muted}>{e.languages}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
