import type { ReactNode } from "react";
import { Link } from "@heroui/react";
import { contact } from "@/data/site";
import styles from "./Terminal.module.css";

// From scratch: a styled panel, not a real shell (CLAUDE.md 6.3). Contact values use HeroUI Link.
// children: an action shown beside the contact rows (below them when narrow) (the "Send me a message" button).
export function Terminal({ children }: { children?: ReactNode }) {
  return (
    <div className={styles.panel}>
      <div className={styles.panelTabs} aria-hidden="true">
        <span className={styles.panelTabActive}>Terminal</span>
        <span>Problems</span>
        <span>Output</span>
      </div>
      <div className={styles.body}>
        <p className={styles.line}>
          <span className={styles.path}>~/portfolio</span> <span className={styles.prompt}>$</span> {contact.command}
        </p>
        <p className={`${styles.line} ${styles.output}`}>{contact.message}</p>
        <div className={styles.split}>
          <dl className={styles.grid}>
            {contact.rows.map((row) => (
              <div key={row.key} className={styles.row}>
                <dt className={styles.key}>{row.key}</dt>
                <dd className={styles.value}>
                  {row.href ? (
                    <Link
                      href={row.href}
                      className={styles.link}
                      {...(row.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {row.value}
                    </Link>
                  ) : (
                    <span className={styles.output}>{row.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          {children && <div className={styles.action}>{children}</div>}
        </div>
        <p className={styles.line} aria-hidden="true">
          <span className={styles.path}>~/portfolio</span> <span className={styles.prompt}>$</span>{" "}
          <span className={styles.caret} />
        </p>
      </div>
    </div>
  );
}
