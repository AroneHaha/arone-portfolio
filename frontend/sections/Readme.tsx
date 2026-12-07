import { site } from "@/data/site";
import { LineGutter } from "@/components/editor/LineGutter";
import { ContributionGrid } from "@/components/editor/ContributionGrid";
import { ButtonLink } from "@/components/Button";
import { HeroName } from "@/components/HeroName";
import styles from "./sections.module.css";

export function Readme() {
  return (
    <section id="readme" className={styles.readme}>
      <div className={styles.readmeInner}>
        {/* Extra numbers are clipped to the content height. */}
        <LineGutter lines={60} />
        <div className={styles.readmeContent}>
          <h1 className={styles.hero}>
            <span className={styles.hash} aria-hidden="true">
              #
            </span>
            <HeroName name={site.name} />
          </h1>
          <p className={styles.lead}>{site.intro}</p>
          {site.availability && <p className={styles.availability}>- {site.availability}</p>}
          <div className={styles.actions}>
            <ButtonLink href="#repos" variant="primary">
              See my projects
            </ButtonLink>
            {site.resume && (
              <ButtonLink href={site.resume} download>
                Download resume
              </ButtonLink>
            )}
          </div>
          <ContributionGrid caption={site.contributionsCaption} />
        </div>
      </div>
    </section>
  );
}
