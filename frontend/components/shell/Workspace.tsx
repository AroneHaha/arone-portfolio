"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@heroui/react";
import { chatbot, sections, type SectionId } from "@/data/site";
import { ChatIcon } from "@/components/icons";
import { TitleBar } from "./TitleBar";
import { ActivityBar } from "./ActivityBar";
import { Explorer } from "./Explorer";
import { TabBar } from "./TabBar";
import { GuideCursor } from "@/components/GuideCursor";
import { ChatPanel } from "./ChatPanel";
import styles from "./shell.module.css";

// One source of truth for the current section, so tabs, activity bar and explorer always agree.
// null until the first measure, and for good on a page with no sections (the 404 page): nothing is highlighted.
function useActiveSection(): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;

    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) return setActive(els[els.length - 1].id as SectionId);
      // Current = last section whose top has passed 40% of the viewport.
      const line = window.innerHeight * 0.4;
      let current = els[0];
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el;
      setActive(current.id as SectionId);
    };

    // IntersectionObserver fires when any section crosses the viewport; we then pick the current one.
    const io = new IntersectionObserver(update, { threshold: [0, 0.25, 0.5, 0.75, 1] });
    els.forEach((el) => io.observe(el));
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return active;
}

export function Workspace({ children }: { children: React.ReactNode }) {
  const active = useActiveSection();
  const [chatOpen, setChatOpen] = useState(false);
  const chatTrigger = useRef<HTMLButtonElement>(null);
  const chatBubble = useRef<HTMLButtonElement>(null);
  const closeChat = () => {
    setChatOpen(false);
    // Back to whichever toggle is on screen: the tab-row button, or the bubble at <= 820px.
    const phone = window.matchMedia("(max-width: 820px)").matches;
    (phone ? chatBubble : chatTrigger).current?.focus();
  };

  return (
    <div id="shell" className={styles.root}>
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <TitleBar />
      <div className={`${styles.row} ${chatOpen ? styles.rowChat : ""}`}>
        <ActivityBar active={active} />
        <Explorer active={active} />
        <main id="content" className={styles.main}>
          <TabBar
            active={active}
            chatOpen={chatOpen}
            onToggleChat={() => setChatOpen((o) => !o)}
            chatTriggerRef={chatTrigger}
          />
          {children}
        </main>
        <ChatPanel open={chatOpen} onClose={closeChat} />
      </div>
      {/* <= 820px only (CSS): the chatbot as a round bubble in the bottom-right corner; the panel pops out of it. */}
      <Button
        ref={chatBubble}
        isIconOnly
        aria-label={chatbot.open}
        aria-expanded={chatOpen}
        aria-controls="chat-panel"
        onPress={() => setChatOpen(true)}
        className={`${styles.chatBubble} ${chatOpen ? styles.chatBubbleHidden : ""}`}
      >
        <ChatIcon size={24} strokeWidth={1.8} />
      </Button>
      <GuideCursor />
    </div>
  );
}
