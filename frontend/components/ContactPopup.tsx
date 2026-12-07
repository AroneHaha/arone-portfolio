"use client";

import { useRef, useState } from "react";
import { Button, Modal } from "@heroui/react";
import { messageForm as copy } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { MailIcon } from "./icons";
import buttonStyles from "./Button.module.css";
import styles from "./ContactPopup.module.css";

const FLIGHT_MS = 560;

// Reads a px token (e.g. --space-6) so the bubble lands exactly where the panel's corner will be.
const px = (name: string) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));

export function ContactPopup() {
  const [open, setOpen] = useState(false);
  const [flying, setFlying] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const bubbleX = useRef<HTMLSpanElement>(null);
  const bubbleY = useRef<HTMLSpanElement>(null);

  function launch() {
    const trigger = triggerRef.current;
    if (flying) return; // Not isDisabled: disabling would drop focus, and closing the modal returns focus here.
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
                <div className={styles.meta}>
                  <p className={styles.to}>
                    <span className={styles.toKey}>{copy.toLabel}</span> {copy.email}
                  </p>
                  <p className={styles.reply}>- {copy.intro}</p>
                </div>
                <ContactForm />
              </Modal.Body>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  );
}
