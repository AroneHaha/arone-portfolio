"use client";

import { useState } from "react";
import { Button, Drawer } from "@heroui/react";
import { mobileNav, type SectionId } from "@/data/site";
import { MenuIcon } from "@/components/icons";
import { ExplorerTree } from "./Explorer";
import styles from "./shell.module.css";

// Burger at the tab row's left end (<= 820px only, via CSS): opens the explorer tree in a HeroUI Drawer from the left.
// The drawer handles focus, Escape, outside taps and swipe-to-close; following a link closes it.
export function MobileNav({ active }: { active: SectionId | null }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        isIconOnly
        variant="ghost"
        aria-label={mobileNav.open}
        aria-expanded={open}
        onPress={() => setOpen(true)}
        className={`${styles.chatButton} ${styles.burger}`}
      >
        <MenuIcon size={18} strokeWidth={1.8} />
      </Button>

      <Drawer>
        <Drawer.Backdrop isOpen={open} onOpenChange={setOpen} variant="transparent">
          <Drawer.Content placement="left">
            <Drawer.Dialog className={styles.drawer} aria-labelledby="drawer-heading">
              <Drawer.Header className={styles.drawerHeader}>
                <Drawer.Heading id="drawer-heading" className={styles.drawerHeading}>
                  {mobileNav.heading}
                </Drawer.Heading>
                <Drawer.CloseTrigger aria-label={mobileNav.close} className={styles.drawerClose} />
              </Drawer.Header>
              <Drawer.Body className={styles.drawerBody}>
                <ExplorerTree active={active} onNavigate={() => setOpen(false)} />
              </Drawer.Body>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
    </>
  );
}
