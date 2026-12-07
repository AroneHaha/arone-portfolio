import type { Ref } from "react";
import { Button, Link } from "@heroui/react";
import { chatbot, sections, type SectionId } from "@/data/site";
import { ChatIcon } from "@/components/icons";
import styles from "./shell.module.css";

type Props = {
  active: SectionId;
  chatOpen: boolean;
  onToggleChat: () => void;
  chatTriggerRef: Ref<HTMLButtonElement>;
};

// HeroUI Tabs were considered, but they are a tablist that swaps panels; these are in-page links, so Link fits.
// The chatbot toggle (HeroUI Button) sits at the row's right end and stays put while the tabs scroll.
export function TabBar({ active, chatOpen, onToggleChat, chatTriggerRef }: Props) {
  return (
    <div className={styles.tabRow}>
      <nav aria-label="Files" className={styles.tabBar}>
        {sections.map((s) => {
          const current = s.id === active;
          return (
            <Link
              key={s.id}
              href={`#${s.id}`}
              aria-current={current ? "true" : undefined}
              className={`${styles.tab} ${current ? styles.tabCurrent : ""}`}
            >
              {s.file}
            </Link>
          );
        })}
      </nav>
      <Button
        ref={chatTriggerRef}
        data-guide="chatbot"
        variant="ghost"
        onPress={onToggleChat}
        aria-label={chatbot.open}
        aria-expanded={chatOpen}
        aria-controls="chat-panel"
        className={`${styles.chatButton} ${chatOpen ? styles.chatButtonOpen : ""}`}
      >
        <ChatIcon size={16} strokeWidth={1.8} />
        <span className={styles.chatButtonLabel} aria-hidden="true">
          {chatbot.open}
        </span>
      </Button>
    </div>
  );
}
