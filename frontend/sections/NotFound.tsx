"use client";

import { useSyncExternalStore } from "react";
import { notFound } from "@/data/site";
import { LineGutter } from "@/components/editor/LineGutter";
import { ButtonLink } from "@/components/Button";
import styles from "./sections.module.css";

const noSubscribe = () => () => {};

// The 404 "README": same layout as the hero, no section id, so nothing in the shell is current.
export function NotFound() {
  // The page is prerendered once, so the path is only known in the browser (null on the server).
  const path = useSyncExternalStore(noSubscribe, () => window.location.pathname, () => null);

  return (
    <section className={styles.readme} aria-labelledby="not-found-heading">
      <div className={styles.readmeInner}>
        <LineGutter lines={20} />
        <div className={styles.readmeContent}>
          <h1 id="not-found-heading" className={styles.hero}>
            <span className={styles.hash} aria-hidden="true">
              #
            </span>
            {notFound.heading}
          </h1>
          <p className={styles.lead}>{notFound.body}</p>
          {path && (
            <p className={styles.missing}>
              - {notFound.missing} {path}
            </p>
          )}
          <div className={styles.actions}>
            <ButtonLink href="/" variant="primary">
              {notFound.home}
            </ButtonLink>
            <ButtonLink href="/#repos">{notFound.projects}</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
