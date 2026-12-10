"use client";

import { Fragment, useState } from "react";
import { Disclosure, Link } from "@heroui/react";
import { explorerFolders, sections, site, type SectionId } from "@/data/site";
import { projectId, projects } from "@/data/projects";
import { HIGHLIGHT_EVENT } from "@/components/ProjectHighlight";
import { ResumePreview } from "@/components/ResumePreview";
import {
  BracesIcon,
  ChevronIcon,
  CodeIcon,
  FileIcon,
  FolderIcon,
  FolderOpenIcon,
  TerminalIcon,
} from "@/components/icons";
import styles from "./shell.module.css";

type Section = (typeof sections)[number];

// File icon by extension, like an editor's file tree.
const fileIcons = { md: FileIcon, ts: CodeIcon, tsx: CodeIcon, cs: CodeIcon, json: BracesIcon, sh: TerminalIcon };

function FileLabel({ file }: { file: string }) {
  const Icon = fileIcons[file.split(".").pop() as keyof typeof fileIcons] ?? FileIcon;
  return (
    <>
      <span className={styles.fileIcon}>
        <Icon size={16} strokeWidth={1.8} />
      </span>
      {file}
    </>
  );
}

type FileRowProps = { s: Section; active: SectionId | null; child?: boolean; onNavigate?: () => void };

function FileRow({ s, active, child = false, onNavigate }: FileRowProps) {
  const current = s.id === active;
  return (
    <li>
      <Link
        href={`/#${s.id}`}
        onPress={onNavigate}
        data-guide={s.id}
        aria-current={current ? "true" : undefined}
        className={`${styles.treeItem} ${child ? styles.treeChild : ""} ${current ? styles.treeCurrent : ""}`}
      >
        <FileLabel file={s.file} />
      </Link>
    </li>
  );
}

type FolderProps = {
  folder: (typeof explorerFolders)[number];
  active: SectionId | null;
  selected: string | null;
  onSelect: (id: string) => void;
  onNavigate?: () => void;
};

function Folder({ folder, active, selected, onSelect, onNavigate }: FolderProps) {
  const [open, setOpen] = useState(true);
  // A project folder lists the projects instead of its section file, so the folder row stands in for it
  // until a project file is selected.
  const files = folder.withProjects ? [] : sections.filter((s) => folder.ids.includes(s.id));
  const hiddenCurrent = active !== null && folder.ids.includes(active) && (!open || (folder.withProjects && !selected));

  return (
    <li>
      <Disclosure isExpanded={open} onExpandedChange={setOpen}>
        <Disclosure.Trigger data-guide={folder.name} className={`${styles.folderRow} ${hiddenCurrent ? styles.folderCurrent : ""}`}>
          <span className={styles.folderIcon}>
            {open ? <FolderOpenIcon size={18} strokeWidth={1.8} /> : <FolderIcon size={18} strokeWidth={1.8} />}
          </span>
          {folder.name}
          <span className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}>
            <ChevronIcon size={14} strokeWidth={1.8} />
          </span>
        </Disclosure.Trigger>
        <Disclosure.Content>
          <ul className={styles.tree}>
            {files.map((s) => (
              <Fragment key={s.id}>
                <FileRow s={s} active={active} child onNavigate={onNavigate} />
                {/* resume.pdf opens the resume preview (a button, not a section link), right under README.md. */}
                {s.id === "readme" && site.resume && (
                  <li>
                    <ResumePreview
                      href={site.resume}
                      label={<FileLabel file={site.resumeFile} />}
                      className={`${styles.treeItem} ${styles.treeChild} ${styles.treeButton}`}
                    />
                  </li>
                )}
              </Fragment>
            ))}
            {folder.withProjects &&
              projects.map((p) => {
                const current = selected === projectId(p);
                return (
                  <li key={p.file}>
                    {/* Scrolls to the card; the event sends one light lap around it (ProjectHighlight). */}
                    <Link
                      href={`/#${projectId(p)}`}
                      onPress={() => {
                        onSelect(projectId(p));
                        onNavigate?.();
                        window.dispatchEvent(new CustomEvent(HIGHLIGHT_EVENT, { detail: projectId(p) }));
                      }}
                      aria-current={current ? "true" : undefined}
                      className={`${styles.treeItem} ${styles.treeChild} ${current ? styles.treeCurrent : ""}`}
                    >
                      <FileLabel file={p.file} />
                    </Link>
                  </li>
                );
              })}
          </ul>
        </Disclosure.Content>
      </Disclosure>
    </li>
  );
}

// The file tree, shared by the sidebar and the phone drawer (MobileNav.tsx, which closes itself via onNavigate).
export function ExplorerTree({ active, onNavigate }: { active: SectionId | null; onNavigate?: () => void }) {
  // The clicked project file stays highlighted until the visitor scrolls out of the projects section.
  const [selected, setSelected] = useState<string | null>(null);
  const [prevActive, setPrevActive] = useState(active);
  if (active !== prevActive) {
    setPrevActive(active);
    if (prevActive === "repos") setSelected(null);
  }
  const atRoot = sections.filter((s) => !explorerFolders.some((f) => f.ids.includes(s.id)));

  return (
    <>
      <p className={styles.explorerRoot}>{site.rootFolder}</p>
      <ul className={styles.tree}>
        {explorerFolders.map((f) => (
          <Folder
            key={f.name}
            folder={f}
            active={active}
            selected={selected}
            onSelect={setSelected}
            onNavigate={onNavigate}
          />
        ))}
        {atRoot.map((s) => (
          <FileRow key={s.id} s={s} active={active} onNavigate={onNavigate} />
        ))}
      </ul>
    </>
  );
}

export function Explorer({ active }: { active: SectionId | null }) {
  return (
    <aside className={styles.explorer} aria-label="Explorer">
      <p className={styles.explorerHeading} aria-hidden="true">
        Explorer
      </p>
      <ExplorerTree active={active} />
    </aside>
  );
}
