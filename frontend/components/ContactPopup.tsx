"use client";

import { useRef, useState } from "react";
import { Button, Modal } from "@heroui/react";
import { messageForm as copy } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { MailIcon } from "./icons";
import buttonStyles from "./Button.module.css";
import styles from "./ContactPopup.module.css";

const FLIGHT_MS = 560;
const SENT_MS = 3000; // success animation (~1s) plus time to read it, then the popup closes itself

// Reads a px token (e.g. --space-6) so the bubble lands exactly where the panel's corner will be.
const px = (name: string) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));

export function ContactPopup() {
  const [open, setOpen] = useState(false);
  const [flying, setFlying] = useState(false);
  const [sent, setSent] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const bubbleX = useRef<HTMLSpanElement>(null);
  const bubbleY = useRef<HTMLSpanElement>(null);

  function onSent() {
    setSent(true);
    closeTimer.current = setTimeout(() => setOpen(false), SENT_MS);
  }

  function launch() {
    const trigger = triggerRef.current;
    if (flying) return; // Not isDisabled: disabling would drop focus, and closing the modal returns focus here.
    // A fresh form on every open (the last success view stays until the panel has closed).
    clearTimeout(closeTimer.current);
    setSent(false);
    if (!trigger || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOpen(true);

    setFlying(true);
    // Wait one frame so the bubble is mounted before animating it.
    requestAnimationFrame(() => {
      const x = bubbleX.current;
      const y = bubbleY.current;
      if (!x || !y) return setOpen(true);

      const from = trigger.getBoundingClientRect();
      const size = px("--size-bubble");
      const inset = px("--space-6");
      const startX = from.left + from.width / 2 - size / 2;
      const startY = from.top + from.height / 2 - size / 2;
      const endX = window.innerWidth - inset - size;
      const endY = window.innerHeight - inset - size;

      // X and Y run on different easings, which bends the straight line into a soft arc.
      x.animate([{ transform: `translateX(${startX}px)` }, { transform: `translateX(${endX}px)` }], {
        duration: FLIGHT_MS,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "forwards",
      });
      y.animate(
        [
          { transform: `translateY(${startY}px) scale(0.4)` },
          { transform: `translateY(${endY}px) scale(1)` },
        ],
        { duration: FLIGHT_MS, easing: "cubic-bezier(0.6, 0, 0.9, 0.6)", fill: "forwards" },
      ).onfinish = () => {
        setOpen(true);
        setFlying(false);
      };
    });
  }

  return (
    <>
      <Button
        ref={triggerRef}
        variant="primary"
        onPress={launch}
        className={`${buttonStyles.button} ${buttonStyles.primary}`}
      >
        {copy.open}
      </Button>

      {flying && (
        <span ref={bubbleX} className={styles.bubbleX} aria-hidden="true">
          <span ref={bubbleY} className={styles.bubble}>
            <MailIcon size={22} strokeWidth={1.8} />
          </span>
        </span>
      )}

      <Modal>
        <Modal.Backdrop
          isOpen={open}
          onOpenChange={setOpen}
          isDismissable
          variant="transparent"
          className={styles.backdrop}
        >
          <Modal.Container className={styles.container}>
            <Modal.Dialog className={styles.panel} aria-labelledby="message-dialog-heading">
              <Modal.Header className={styles.header}>
                <span className={styles.headerIcon}>
                  <MailIcon size={16} strokeWidth={1.8} />
                </span>
                <Modal.Heading id="message-dialog-heading" className={styles.heading}>
                  {copy.heading}
                </Modal.Heading>
                <Modal.CloseTrigger className={styles.close} aria-label="Close" />
              </Modal.Header>
              <Modal.Body className={styles.body}>
                {/* Stays in the layout (hidden) after sending, so the panel keeps its size under the success view. */}
                <div className={`${styles.formView} ${sent ? styles.cleared : ""}`}>
                  <div className={styles.meta}>
                    <p className={styles.to}>
                      <span className={styles.toKey}>{copy.toLabel}</span> {copy.email}
                    </p>
                    <p className={styles.reply}>- {copy.intro}</p>
                  </div>
                  <ContactForm onSent={onSent} />
                </div>
                {sent && (
                  <div className={styles.sent}>
                    {/* Circle draws itself, then the check inside it, then the text rises in. */}
                    <svg className={styles.sentMark} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
                      <circle className={styles.sentCircle} cx="32" cy="32" r="28" pathLength={1} />
                      <path className={styles.sentCheck} d="M20 33l8 8 16-17" pathLength={1} />
                    </svg>
                    {/* Focus moves here (the Send button is gone), so screen readers read the confirmation. */}
                    <p ref={(el) => el?.focus()} tabIndex={-1} className={styles.sentTitle}>
                      {copy.sentTitle}
                    </p>
                    <p className={styles.sentText}>{copy.sentText}</p>
                  </div>
                )}
              </Modal.Body>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  );
}
