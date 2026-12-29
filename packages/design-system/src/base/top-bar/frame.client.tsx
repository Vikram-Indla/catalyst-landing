"use client";

import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { IconButton } from "../icon-button";
import styles from "./index.module.css";

/** A place the bar leads to. */
export interface BarLink {
  readonly href: string;
  readonly label: string;
}

interface FrameProps {
  readonly label: string;
  readonly openLabel: string;
  readonly closeLabel: string;
  readonly links: readonly BarLink[];
  readonly signIn: BarLink;
  readonly brand: ReactNode;
  readonly tools: ReactNode;
  readonly action: ReactNode;
}

function useMenu() {
  const [isOpen, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);
  return { isOpen, setOpen, button };
}

/** The bar with its menu: Escape closes it and gives the focus back, and so does choosing a place. */
export function Frame(props: FrameProps) {
  const { label, openLabel, closeLabel, links, signIn, brand, tools, action } = props;
  const { isOpen, setOpen, button } = useMenu();
  const id = useId();
  const close = () => {
    setOpen(false);
  };
  return (
    <header className={styles.root}>
      <div className={styles.inner}>
        {brand}
        <nav id={id} className={styles.nav} aria-label={label} data-open={isOpen}>
          <ul className={styles.links}>
            {[...links, signIn].map(({ href, label: name }) => (
              <li key={href} data-folded={href === signIn.href}>
                <a href={href} className={styles.link} onClick={close}>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.tools}>
          {tools}
          <a href={signIn.href} className={styles.signIn}>
            {signIn.label}
          </a>
          <div className={styles.action}>{action}</div>
          <div className={styles.menu}>
            <IconButton
              ref={button}
              icon={isOpen ? "cross" : "menu"}
              label={isOpen ? closeLabel : openLabel}
              controls={id}
              isExpanded={isOpen}
              onPress={() => {
                setOpen(!isOpen);
              }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
