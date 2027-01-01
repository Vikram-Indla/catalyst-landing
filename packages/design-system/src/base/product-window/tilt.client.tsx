"use client";

import { type PointerEvent, type ReactNode, useRef } from "react";

import styles from "./index.module.css";

interface TiltProps {
  readonly children: ReactNode;
}

/** Holds the window in space: it leans a little towards a mouse that moves over it, and settles when the mouse leaves. */
export function Tilt({ children }: TiltProps) {
  const space = useRef<HTMLDivElement>(null);
  const lean = (x: number, y: number) => {
    space.current?.style.setProperty("--c1-page-lean-x", String(x));
    space.current?.style.setProperty("--c1-page-lean-y", String(y));
  };
  const follow = ({ pointerType, clientX, clientY, currentTarget }: PointerEvent) => {
    if (pointerType !== "mouse") return;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    lean((clientX - left) / width - 0.5, (clientY - top) / height - 0.5);
  };
  return (
    <div
      ref={space}
      className={styles.space}
      onPointerMove={follow}
      onPointerLeave={() => {
        lean(0, 0);
      }}
    >
      {children}
    </div>
  );
}
