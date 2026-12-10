import { Fragment, useRef, type Ref } from "react";
import { Button, Link, ToggleButton } from "@heroui/react";
import { chatbot, sections, site, themeToggle, type SectionId } from "@/data/site";
import { ResumePreview } from "@/components/ResumePreview";
import { ChatIcon, MoonIcon, SunIcon } from "@/components/icons";
import { switchTheme, useTheme } from "@/components/theme";
import { MobileNav } from "./MobileNav";
import styles from "./shell.module.css";

type Props = {
  active: SectionId | null;
  chatOpen: boolean;
  onToggleChat: () => void;
  chatTriggerRef: Ref<HTMLButtonElement>;
};

// HeroUI Tabs were considered, but they are a tablist that swaps panels; these are in-page links, so Link fits.
// The chatbot toggle (HeroUI Button) sits at the row's right end and stays put while the tabs scroll.
// <= 820px the tabs give way to a burger (MobileNav) plus the current file's name, and the chatbot moves to a
// floating bubble (ChatBubble in Workspace.tsx).
export function TabBar({ active, chatOpen, onToggleChat, chatTriggerRef }: Props) {
  const theme = useTheme();
  const themeRef = useRef<HTMLButtonElement>(null);
  // The new theme grows out of the toggle's centre.
  const onTheme = (light: boolean) => {
    const box = themeRef.current?.getBoundingClientRect();
    const from = box ? { x: box.left + box.width / 2, y: box.top + box.height / 2 } : { x: innerWidth, y: 0 };
    switchTheme(light ? "light" : "dark", from);
  };
  const currentFile = sections.find((s) => s.id === active)?.file;
  return (
    <div className={styles.tabRow}>
      <MobileNav active={active} />
      {currentFile && <span className={styles.currentFile}>{currentFile}</span>}
      <nav aria-label="Files" className={styles.tabBar}>
        {sections.map((s) => {
          const current = s.id === active;
          return (
            <Fragment key={s.id}>
              <Link
                href={`/#${s.id}`}
                aria-current={current ? "true" : undefined}
                className={`${styles.tab} ${current ? styles.tabCurrent : ""}`}
              >
                {s.file}
              </Link>
              {/* resume.pdf, right after README.md: it isn't a section, so it opens the resume preview instead of scrolling. */}
              {s.id === "readme" && site.resume && (
                <ResumePreview
                  href={site.resume}
                  label={site.resumeFile}
                  className={`${styles.tab} ${styles.tabButton}`}
                />
              )}
            </Fragment>
          );
        })}
      </nav>
      {/* Moon = dark (default), sun = light; pressed means light. */}
      <ToggleButton
        isIconOnly
        ref={themeRef}
        isSelected={theme === "light"}
        onChange={onTheme}
        variant="ghost"
        aria-label={themeToggle.label}
        className={`${styles.chatButton} ${styles.themeButton}`}
      >
        <span className={styles.themeIcon}>
          <MoonIcon size={16} strokeWidth={1.8} />
          <SunIcon size={16} strokeWidth={1.8} />
        </span>
      </ToggleButton>
      <Button
        ref={chatTriggerRef}
        data-guide="chatbot"
        variant="ghost"
        onPress={onToggleChat}
        aria-label={chatbot.open}
        aria-expanded={chatOpen}
        aria-controls="chat-panel"
        className={`${styles.chatButton} ${styles.chatToggle} ${chatOpen ? styles.chatButtonOpen : ""}`}
      >
        <ChatIcon size={16} strokeWidth={1.8} />
        <span className={styles.chatButtonLabel} aria-hidden="true">
          {chatbot.open}
        </span>
      </Button>
    </div>
  );
}
