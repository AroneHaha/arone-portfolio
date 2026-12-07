import { Terminal } from "@/components/Terminal";
import { ContactPopup } from "@/components/ContactPopup";
import { messageForm } from "@/data/site";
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
          <ContactPopup />
        </Terminal>
      </div>
    </section>
  );
}
