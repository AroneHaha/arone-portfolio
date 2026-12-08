"use client";

import { useState } from "react";
import { Button, FieldError, Form, Input, Label, Link, TextArea, TextField, Tooltip } from "@heroui/react";
import type { ValidationResult } from "react-aria-components";
import { messageForm as copy } from "@/data/site";
import { HelpIcon } from "./icons";
import buttonStyles from "./Button.module.css";
import styles from "./ContactForm.module.css";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sending" | "failed" | "notConnected";

// Plain-sentence errors (CLAUDE.md 7.7) instead of the browser's default messages.
const errorFor =
  ({ missing, invalid }: { missing: string; invalid?: string }) =>
  (v: ValidationResult) =>
    v.validationDetails.valueMissing ? missing : v.validationDetails.typeMismatch && invalid ? invalid : v.validationErrors[0];

// onSent: the popup swaps the form for its success view.
export function ContactForm({ onSent }: { onSent: () => void }) {
  const [status, setStatus] = useState<Status>("idle");
  const [hintOpen, setHintOpen] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!ACCESS_KEY) return setStatus("notConnected");

    setStatus("sending");
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, access_key: ACCESS_KEY, subject: copy.subject }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      onSent();
    } catch {
      setStatus("failed");
    }
  }

  const { name, email, company, message } = copy.fields;

  return (
    <Form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.fields}>
        <div className={styles.row}>
          <TextField name="name" isRequired autoComplete="name" className={styles.field}>
            <Label className={styles.label}>{name.label}</Label>
            <Input className={styles.input} placeholder={name.placeholder} />
            <FieldError className={styles.error}>{errorFor(name)}</FieldError>
          </TextField>

          <TextField name="email" type="email" isRequired autoComplete="email" className={styles.field}>
            <div className={styles.labelRow}>
              <Label className={styles.label}>{email.label}</Label>
              {/* Hover or focus shows the hint; press opens it too, since touch screens have no hover. */}
              <Tooltip delay={0} isOpen={hintOpen} onOpenChange={setHintOpen}>
                <Button
                  isIconOnly
                  variant="ghost"
                  aria-label={email.hint}
                  onPress={() => setHintOpen(true)}
                  className={styles.hint}
                >
                  <HelpIcon size={16} strokeWidth={1.8} />
                </Button>
                <Tooltip.Content placement="top" className={styles.tooltip}>
                  {email.hint}
                </Tooltip.Content>
              </Tooltip>
            </div>
            <Input className={styles.input} placeholder={email.placeholder} />
            <FieldError className={styles.error}>{errorFor(email)}</FieldError>
          </TextField>
        </div>

        <TextField name="company" autoComplete="organization" className={styles.field}>
          <Label className={styles.label}>
            {company.label} <span className={styles.optional}>{company.optional}</span>
          </Label>
          <Input className={styles.input} />
        </TextField>

        <TextField name="message" isRequired className={styles.field}>
          <Label className={styles.label}>{message.label}</Label>
          <TextArea className={`${styles.input} ${styles.textarea}`} rows={5} />
          <FieldError className={styles.error}>{errorFor(message)}</FieldError>
        </TextField>

        {/* Web3Forms spam honeypot: hidden from people and assistive tech, bots fill it in. */}
        <input type="checkbox" name="botcheck" className={styles.honeypot} tabIndex={-1} aria-hidden="true" />
      </div>

      <div className={styles.footer}>
        <p className={styles.status} role="status">
          {(status === "failed" || status === "notConnected") && (
            <>
              {status === "failed" ? copy.failed : copy.notConnected}{" "}
              <Link href={`mailto:${copy.email}`} className={styles.mailLink}>
                {copy.email}
              </Link>
              .
            </>
          )}
        </p>
        <Button
          type="submit"
          variant="primary"
          isPending={status === "sending"}
          className={`${buttonStyles.button} ${buttonStyles.primary} ${styles.submit}`}
        >
          {status === "sending" ? copy.sending : copy.submit}
        </Button>
      </div>
    </Form>
  );
}
