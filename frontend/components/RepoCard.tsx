"use client";

import Image from "next/image";
import { Card, Link } from "@heroui/react";
import { languages, type Project } from "@/data/projects";
import { RepoIcon } from "./icons";
import { Pill } from "./Pill";
import styles from "./RepoCard.module.css";

export function RepoCard({ project }: { project: Project }) {
  // Only the live demo is linked (by request): visitors don't need the repos.
  const { name, label, role, description, tech, updated, demo: href, image, imageAlt } = project;

  return (
    <Card className={styles.card} render={(props) => <article {...props} />}>
      <Image
        src={image}
        alt={imageAlt}
        className={styles.shot}
        sizes="(max-width: 820px) 100vw, 480px"
        placeholder="blur"
      />
      <div className={styles.body}>
        <div className={styles.header}>
          <RepoIcon size={16} strokeWidth={1.8} />
          <h3 className={styles.name}>
            {href ? (
              <Link href={href} target="_blank" rel="noopener noreferrer" className={styles.nameLink}>
                {name}
              </Link>
            ) : (
              name
            )}
          </h3>
          <Pill className={styles.pill}>{label}</Pill>
        </div>
        <p className={styles.role}>
          Role: <span className={styles.roleValue}>{role}</span>
        </p>
        <p className={styles.description}>{description}</p>
        <div className={styles.meta}>
          {tech.map((t) => (
            <span key={t} className={styles.lang}>
              <span className={styles.dot} style={{ background: `var(--lang-${t})` }} aria-hidden="true" />
              {languages[t]}
            </span>
          ))}
          <span>Updated {updated}</span>
        </div>
      </div>
    </Card>
  );
}
