"use client";

import { useEffect, useId, useRef } from "react";

import { Icon } from "../icon";
import { PlaceLink } from "../place-link";
import type { Tag } from "../tag-list/tag";
import styles from "./menu.module.css";
import { useOpen } from "./use-open";

/** A page the bar's menu leads to. */
export interface MenuPlace extends Pick<Tag, "name" | "icon" | "tone"> {
  readonly href: string;
  readonly line: string;
  readonly isHere: boolean;
}

interface MenuProps {
  readonly label: string;
  readonly places: readonly MenuPlace[];
  readonly onPick: () => void;
}

const few = 4;
const isMouse = (event: Event) => "pointerType" in event && event.pointerType === "mouse";

function usePanel() {
  const { isOpen, setOpen, button } = useOpen();
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const group = root.current;
    const isOutside = (target: EventTarget | null) =>
      target instanceof Node && group?.contains(target) === false;
    const listening = new AbortController();
    const { signal } = listening;
    const onHover = (event: Event) => {
      if (isMouse(event)) setOpen(event.type === "pointerenter");
    };
    group?.addEventListener("pointerenter", onHover, { signal });
    group?.addEventListener("pointerleave", onHover, { signal });
    group?.addEventListener(
      "focusout",
      ({ relatedTarget }) => {
        if (isOutside(relatedTarget)) setOpen(false);
      },
      { signal },
    );
    window.addEventListener(
      "pointerdown",
      ({ target }) => {
        if (isOutside(target)) setOpen(false);
      },
      { signal },
    );
    return () => {
      listening.abort();
    };
  }, [setOpen]);
  return { isOpen, setOpen, button, root };
}

/**
 * A group of pages under one name. A mouse opens it by passing over, a finger or the keyboard by pressing; Escape, a
 * press elsewhere or leaving it closes it. Inside the folded menu of a narrow screen it is always open.
 */
export function Menu({ label, places, onPick }: MenuProps) {
  const { isOpen, setOpen, button, root } = usePanel();
  const id = useId();
  const pick = () => {
    setOpen(false);
    onPick();
  };
  return (
    <div ref={root} className={styles.root}>
      <button
        ref={button}
        type="button"
        className={styles.button}
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={({ nativeEvent }) => {
          setOpen(isMouse(nativeEvent) || !isOpen);
        }}
      >
        {label}
        <Icon name="chevron-down" size="small" />
      </button>
      <p className={styles.title}>{label}</p>
      <div id={id} className={styles.panel} data-open={isOpen}>
        <ul className={styles.list} aria-label={label} data-few={places.length < few}>
          {places.map((place) => (
            <li key={place.href}>
              <PlaceLink {...place} onPick={pick} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
