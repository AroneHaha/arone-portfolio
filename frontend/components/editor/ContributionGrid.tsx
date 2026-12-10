import { getContributions } from "@/data/contributions";
import styles from "./editor.module.css";

// From scratch: no HeroUI heatmap. Levels are real GitHub contributions (0 to 4), refreshed hourly (data/contributions.ts).
export async function ContributionGrid({ caption }: { caption: string }) {
  const weeks = await getContributions();
  return (
    <figure className={styles.contribFigure}>
      <div className={styles.contribBox}>
        <div className={styles.contribGrid} aria-hidden="true">
          {weeks.map((days, w) =>
            // The first week of the year starts mid-week; pad it so weekdays line up.
            [...Array(w === 0 ? 7 - days.length : 0).fill(-1), ...days].map((level, d) => (
              <span
                key={`${w}-${d}`}
                className={styles.cell}
                style={{ background: level < 0 ? "transparent" : `var(--contrib-${level})` }}
              />
            )),
          )}
        </div>
      </div>
      <figcaption className={styles.contribCaption}>{caption}</figcaption>
    </figure>
  );
}
