"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

import type { Content } from "@/content";
import { type Locale, site } from "@/content/site";

import { BrandMark, CloseIcon, GlobeIcon, MenuIcon, MoonIcon, SunIcon } from "./marks";
import styles from "./site.module.css";
import { isDark, setTheme, subscribeTheme } from "./theme";

function ThemeToggle({ nav }: { readonly nav: Content["nav"] }) {
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => false);
  return (
    <button type="button" className={styles.iconButton} onClick={() => setTheme(dark ? "light" : "dark")} aria-label={dark ? nav.themeLight : nav.themeDark}>
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

interface HeaderProps {
  readonly locale: Locale;
  readonly nav: Content["nav"];
}

/** The top bar: the mark, the page's sections, language and theme, then "Sign in" and "Request access". */
export function Header({ locale, nav }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const other: Locale = locale === "en" ? "ar" : "en";
  const links = [
    { href: "#story", label: nav.story },
    { href: "#security", label: nav.security },
    { href: "#plans", label: nav.plans },
    { href: "#questions", label: nav.questions },
  ];
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`${styles.header} onInk`} data-open={open}>
      <div className={`container ${styles.bar}`}>
        <Link href={`/${locale}`} className={styles.brand} aria-label={nav.home}>
          <BrandMark />
          <span>{site.name}</span>
        </Link>
        <nav className={styles.nav} aria-label={nav.label} id="site-nav">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
            <li className={styles.navOnlySmall}>
              <a href={site.signInUrl} onClick={close}>
                {nav.signIn}
              </a>
            </li>
          </ul>
        </nav>
        <div className={styles.tools}>
          <Link href={`/${other}`} className={styles.language} lang={other} aria-label={nav.languageLabel}>
            <GlobeIcon width={18} height={18} />
            <span>{nav.language}</span>
          </Link>
          <ThemeToggle nav={nav} />
          <a href={site.signInUrl} className={`textLink ${styles.signIn}`}>
            {nav.signIn}
          </a>
          <a href="#request" className={`btn ${styles.cta}`} data-look="quiet" onClick={close}>
            {nav.requestAccess}
          </a>
          <button
            ref={menuButton}
            type="button"
            className={`${styles.iconButton} ${styles.menuButton}`}
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? nav.close : nav.menu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
