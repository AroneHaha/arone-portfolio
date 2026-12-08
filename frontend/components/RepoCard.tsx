"use client";

import Image from "next/image";
import { Card, Link } from "@heroui/react";
import { languages, type Project } from "@/data/projects";
import { RepoIcon } from "./icons";
import { Pill } from "./Pill";
import styles from "./RepoCard.module.css";

export function RepoCard({ project }: { project: Project }) {
  const { name, label, role, description, tech, updated, demo, repo, image, imageAlt } = project;
  const href = demo ?? repo;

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
          {demo && repo && (
            <Link href={repo} target="_blank" rel="noopener noreferrer" className={styles.codeLink}>
              Code
            </Link>
          )}
        </div>
      </div>
    </Card>
  );
}
