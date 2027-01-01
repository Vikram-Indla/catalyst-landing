"use client";

import Link from "next/link";
import { type ReactNode, useId } from "react";

import { IconButton } from "../icon-button";
import styles from "./index.module.css";
import { Menu, type MenuPlace } from "./menu.client";
import { useOpen } from "./use-open";

/** A place the bar leads to. */
export interface BarLink {
  readonly href: string;
  readonly label: string;
}

/** The bar's menu: pages of one kind under one name. */
export interface BarMenu {
  readonly label: string;
  readonly places: readonly MenuPlace[];
}

interface FrameProps {
  readonly label: string;
  readonly openLabel: string;
  readonly closeLabel: string;
  readonly menu: BarMenu;
  readonly links: readonly BarLink[];
  readonly signIn: BarLink;
  readonly brand: ReactNode;
  readonly tools: ReactNode;
  readonly action: ReactNode;
}

/** The bar with its menu: Escape closes it and gives the focus back, and so does choosing a place. */
export function Frame(props: FrameProps) {
  const { label, openLabel, closeLabel, menu, links, signIn, brand, tools, action } = props;
  const { isOpen, setOpen, close, button } = useOpen();
  const id = useId();
  return (
    <header className={styles.root}>
      <div className={styles.inner}>
        {brand}
        <nav id={id} className={styles.nav} aria-label={label} data-open={isOpen}>
          <ul className={styles.links}>
            <li>
              <Menu {...menu} onPick={close} />
            </li>
            {links.map(({ href, label: name }) => (
              <li key={href}>
                <Link href={href} className={styles.link} onClick={close}>
                  {name}
                </Link>
              </li>
            ))}
            <li data-folded="true">
              <a href={signIn.href} className={styles.link}>
                {signIn.label}
              </a>
            </li>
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
