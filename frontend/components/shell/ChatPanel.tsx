"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button, Link } from "@heroui/react";
import PromptBar from "@/components/PromptBar/PromptBar";
import { chatbot } from "@/data/site";
import { chatTopics, type ChatTopic } from "@/data/chat-topics";
import { CloseIcon, CodeIcon } from "@/components/icons";
import styles from "./ChatPanel.module.css";

function BotMessage({ children, reveal = false }: { children: ReactNode; reveal?: boolean }) {
  return (
    <div className={`${styles.message} ${reveal ? styles.reveal : ""}`}>
      <span className={styles.avatar} aria-hidden="true">
        <CodeIcon size={16} strokeWidth={1.8} />
      </span>
      <div className={styles.text}>{children}</div>
    </div>
  );
}

function ContactLink() {
  return (
    <Link href="/#terminal" className={styles.link}>
      {chatbot.contactLink}
    </Link>
  );
}

function TopicAnswer({ topic }: { topic: ChatTopic }) {
  return (
    <BotMessage reveal>
      {topic.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {topic.list && (
        <ul className={styles.answerList}>
          {topic.list.map((item) => (
            <li key={item.text}>
              {item.label && <span className={styles.itemLabel}>{item.label}</span>}
              {item.href ? (
                <Link
                  href={item.href}
                  className={styles.link}
                  {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {item.text}
                </Link>
              ) : (
                item.text
              )}
            </li>
          ))}
        </ul>
      )}
      {topic.contactLink && (
        <p>
          <ContactLink />
        </p>
      )}
    </BotMessage>
  );
}

type Sent = { id: number; text: string; topic?: ChatTopic; ready: boolean };

const REPLY_MS = 900; // the assistant "types" this long before its reply shows

// Chat side panel: HeroUI Button/Link plus the React Bits PromptBar composer (by request, exception to 2.1).
// Not HeroUI Drawer or Modal: those overlay the page, and this one sits in the shell row so main shrinks beside it.
// Topic chips answer from the site's data (chat-topics.ts).
// shortcut: no chatbot behind it yet; typed messages get the "not connected" reply. Connect an API route to answer.
export function ChatPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState<Sent[]>([]);
  const nextId = useRef(0);

  // The visitor's message shows at once; the reply follows after a short typing pause.
  function post(text: string, topic?: ChatTopic) {
    const id = nextId.current++;
    setSent((s) => [...s, { id, text, topic, ready: false }]);
    setTimeout(() => setSent((s) => s.map((m) => (m.id === id ? { ...m, ready: true } : m))), REPLY_MS);
  }

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  // <= 820px the panel floats over the page: lock the page's scroll while it's open.
  useEffect(() => {
    if (!open || !window.matchMedia("(max-width: 820px)").matches) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, [open]);

  // While a reply is still "typing", the topic chips wait, so visitors can't stack up questions.
  const replying = sent.some((m) => !m.ready);

  // Glide to the newest message (jump with reduced motion).
  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    log.scrollTo({ top: log.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [sent]);

  return (
    <>
      {/* <= 820px only (CSS): a clear layer over the page, so a tap outside the panel closes it and does nothing else. */}
      {open && <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />}
      <aside
        id="chat-panel"
        aria-labelledby="chat-heading"
        className={`${styles.chat} ${open ? styles.open : ""}`}
        inert={!open}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
      >
        <div className={styles.inner}>
          <header className={styles.header}>
            <h2 id="chat-heading" className={styles.heading}>
              {chatbot.heading}
            </h2>
            <Button ref={closeRef} isIconOnly variant="ghost" aria-label={chatbot.close} onPress={onClose} className={styles.iconButton}>
              <CloseIcon size={18} strokeWidth={1.8} />
            </Button>
          </header>

          {/* On phones the panel covers the page, so following an in-page link closes it to show the target. */}
          <div
            ref={logRef}
            className={styles.messages}
            role="log"
            onClick={(e) => {
              const a = (e.target as HTMLElement).closest('a[href^="/#"]');
              if (a && window.matchMedia("(max-width: 820px)").matches) onClose();
            }}
          >
            <BotMessage>
              <p>{chatbot.greeting}</p>
              <p>
                {chatbot.notReady} <ContactLink />
              </p>
            </BotMessage>
            {sent.map((m) => (
              <div key={m.id} className={styles.thread}>
                <p className={`${styles.userMessage} ${styles.reveal}`}>{m.text}</p>
                {/* Distinct keys so the answer mounts fresh (and plays its entrance) when the dots finish. */}
                {!m.ready ? (
                  <BotMessage key="typing">
                    <span className={styles.typing} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  </BotMessage>
                ) : m.topic ? (
                  <TopicAnswer key="answer" topic={m.topic} />
                ) : (
                  <BotMessage key="answer" reveal>
                    <p>
                      {chatbot.reply} <ContactLink />
                    </p>
                  </BotMessage>
                )}
              </div>
            ))}
          </div>

          {/* isPending, not isDisabled: presses are ignored but a focused chip keeps keyboard focus. */}
          <div role="group" aria-label={chatbot.topicsLabel} className={styles.topics}>
            {chatTopics.map((t) => (
              <Button
                key={t.label}
                variant="ghost"
                isPending={replying}
                onPress={() => post(t.label, t)}
                className={styles.topic}
              >
                {t.label}
              </Button>
            ))}
          </div>

          {/* Disabled for now (by request): a disabled fieldset turns off the textarea and send button inside it.
              Remove `disabled` to let visitors type again; they'd get the chatbot.reply message. */}
          <fieldset disabled className={styles.composer}>
            {/* Sources, commands, models, effort (and with it the sparks and glow) and dictation are all off:
                none of them would do anything here. width is only a cap; the composer's CSS limits it to 100%. */}
            <PromptBar
              placeholder={chatbot.placeholder}
              sources={[]}
              commands={[]}
              models={[]}
              efforts={[]}
              background="var(--bg-editor)"
              color="var(--text-strong)"
              width={9999}
              onSend={(text) => post(text)}
              className={styles.prompt}
            />
          </fieldset>
        </div>
      </aside>
    </>
  );
}
