"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { Button, Link } from "@heroui/react";
import { education as e, type Certification } from "@/data/education";
import { ArrowLeftIcon, OpenIcon } from "./icons";
import styles from "@/sections/sections.module.css";

// Ledger: issuer in a mono column, the certificate beside it. A row with an href is a real link to the badge (new tab).
// shortcut: rows without one are HeroUI Buttons with hover/press feedback only (by request); add an href once the certificate is online.
// stagger: the row's place in the entrance (the "all" view's rows rise in one after another).
function Ledger({ items, stagger = 0 }: { items: Certification[]; stagger?: number }) {
  return (
    <ul className={styles.ledger}>
      {items.map((c, i) => {
        const row = (
          <>
            <span className={styles.issuer}>{c.issuer}</span>
            <span className={styles.certTitle}>{c.title}</span>
            <span className={styles.certIcon}>
              <OpenIcon size={16} strokeWidth={1.8} />
            </span>
          </>
        );
        return (
          <li key={c.title} style={{ "--i": stagger + i } as CSSProperties}>
            {c.href ? (
              <Link href={c.href} target="_blank" rel="noopener noreferrer" className={styles.cert}>
                {row}
              </Link>
            ) : (
              <Button variant="ghost" className={styles.cert}>
                {row}
              </Button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

type View = "main" | "all";

/*
 * Education body with two views (by request). "View all" slides the degree and coursework out to the left and
 * slides in every certification from the right; "Go back" reverses it. The box's height glides between the two,
 * so the page below moves smoothly. Not a HeroUI Tabs/Modal: this swaps content in place, in the page flow.
 */
export function EducationViews() {
  const [view, setView] = useState<View>("main");
  const box = useRef<HTMLDivElement>(null);
  const viewAllRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const moved = useRef(false);

  const all = [...e.certifications, ...e.moreCertifications];
  const half = Math.ceil(all.length / 2);

  function go(next: View) {
    const el = box.current;
    moved.current = true;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setView(next);
    // Lock the current height, swap views (the new one takes the flow), then glide to its height.
    const from = el.offsetHeight;
    flushSync(() => setView(next));
    const to = el.offsetHeight;
    if (to === from) return; // no height change, so no transitionend would come to unlock it
    el.style.height = `${from}px`;
    void el.offsetHeight; // apply the start height before the transition
    el.style.height = `${to}px`;
    el.addEventListener("transitionend", function done(ev) {
      if (ev.target !== el || ev.propertyName !== "height") return;
      el.style.height = "";
      el.removeEventListener("transitionend", done);
    });
  }

  // Keyboard focus follows the swap: to "Go back" on open, back to "View all" on return (not on first render).
  useEffect(() => {
    if (!moved.current) return;
    (view === "all" ? backRef : viewAllRef).current?.focus();
  }, [view]);

  return (
    <div ref={box} className={styles.eduViews}>
      <div className={`${styles.eduView} ${styles.eduMain}`} data-active={view === "main"} inert={view !== "main"}>
        {/* Names the section (aria-labelledby) even while this view is hidden. */}
        <h2 id="education-heading" className={styles.h2}>
          {e.heading}
        </h2>
        <div className={styles.eduGrid}>
          <div>
            <p className={styles.degree}>{e.degree}</p>
            <p className={styles.muted}>
              {e.school}, {e.years}
            </p>
            <h3 className={`${styles.h3} ${styles.eduSub}`}>{e.courseworkLabel}</h3>
            {/* Same ledger rhythm as the certifications, without the interaction, so both columns line up. */}
            <ul className={styles.ledger}>
              {e.coursework.map((c) => (
                <li key={c} className={styles.course}>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className={styles.certsHead}>
              <h3 className={styles.h3}>{e.certificationsHeading}</h3>
              {e.moreCertifications.length > 0 && (
                <Button ref={viewAllRef} variant="ghost" onPress={() => go("all")} className={styles.moreCerts}>
                  {e.moreCertificationsButton}
                </Button>
              )}
            </div>
            <Ledger items={e.certifications} />
            <h3 className={`${styles.h3} ${styles.eduSub}`}>{e.languagesHeading}</h3>
            <p className={styles.muted}>{e.languages}</p>
          </div>
        </div>
      </div>

      <div className={`${styles.eduView} ${styles.eduAll}`} data-active={view === "all"} inert={view !== "all"}>
        <Button ref={backRef} variant="ghost" onPress={() => go("main")} className={styles.backButton}>
          <span className={styles.backIcon}>
            <ArrowLeftIcon size={16} strokeWidth={1.8} />
          </span>
          {e.backButton}
        </Button>
        {/* The visible title of this view, so an h2 (styled like the other h3s). */}
        <h2 className={styles.h3}>{e.allCertificationsHeading}</h2>
        <div className={styles.eduGrid}>
          <Ledger items={all.slice(0, half)} />
          <Ledger items={all.slice(half)} stagger={half} />
        </div>
      </div>
    </div>
  );
}
