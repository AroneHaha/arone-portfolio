import { projectId, projects } from "@/data/projects";
import { RepoCard } from "@/components/RepoCard";
import { ProjectHighlight } from "@/components/ProjectHighlight";
import styles from "./sections.module.css";

export function Projects() {
  return (
    <section id="repos" className={`${styles.section} ${styles.repos}`} aria-labelledby="repos-heading">
      <div className={styles.sectionInner}>
        <h2 id="repos-heading" className={styles.h2}>
          Pinned projects
        </h2>
        <div className={styles.grid}>
          {projects.map((p) => (
            <ProjectHighlight key={p.name} id={projectId(p)}>
              <RepoCard project={p} />
            </ProjectHighlight>
          ))}
        </div>
      </div>
    </section>
  );
}
