"use client";

import { useState } from "react";
import { Button, Modal } from "@heroui/react";
import { ButtonLink } from "./Button";
import buttonStyles from "./Button.module.css";
import popup from "./ContactPopup.module.css";
import styles from "./ResumePreview.module.css";

// Opens the resume PDF in a HeroUI Modal first; the download button lives inside it.
export function ResumePreview({ href }: { href: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onPress={() => setOpen(true)} className={`${buttonStyles.button} ${buttonStyles.secondary}`}>
        Preview resume
      </Button>

      <Modal>
        <Modal.Backdrop isOpen={open} onOpenChange={setOpen} isDismissable variant="transparent">
          <Modal.Container className={styles.container}>
            <Modal.Dialog className={`${popup.panel} ${styles.panel}`} aria-labelledby="resume-dialog-heading">
              <Modal.Header className={popup.header}>
                <Modal.Heading id="resume-dialog-heading" className={popup.heading}>
                  Resume
                </Modal.Heading>
                <Modal.CloseTrigger className={popup.close} aria-label="Close" />
              </Modal.Header>
              <Modal.Body className={styles.body}>
                <iframe src={href} title="Resume preview" className={styles.frame} />
              </Modal.Body>
              <Modal.Footer className={styles.footer}>
                <ButtonLink href={href} variant="primary" download>
                  Download resume
                </ButtonLink>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  );
}
