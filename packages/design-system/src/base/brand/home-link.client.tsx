"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import styles from "./index.module.css";

interface HomeLinkProps {
  readonly href: string;
  readonly label: string;
  readonly children: ReactNode;
}

/** The way home. A link to the page the visitor is already on moves nothing, so there it goes back up to the top. */
export function HomeLink({ href, label, children }: HomeLinkProps) {
  return (
    <Link
      href={href}
      className={styles.root}
      aria-label={label}
      onClick={({ currentTarget }) => {
        if (currentTarget.pathname === window.location.pathname) window.scrollTo({ top: 0 });
      }}
    >
      {children}
    </Link>
  );
}
