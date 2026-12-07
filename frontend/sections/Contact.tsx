import { Terminal } from "@/components/Terminal";
import { ContactPopup } from "@/components/ContactPopup";
import { ResumePreview } from "@/components/ResumePreview";
import { messageForm, site } from "@/data/site";
import styles from "./sections.module.css";

export function Contact() {
  return (
    <section id="terminal" className={styles.contact} aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="sr-only">
        {messageForm.sectionHeading}
      </h2>
      <div className={styles.contactInner}>
        <Terminal>
          <p>{messageForm.prompt}</p>
          <div className={styles.actions}>
            <ContactPopup />
            {site.resume && <ResumePreview href={site.resume} />}
          </div>
        </Terminal>
      </div>
    </section>
  );
}
