"use client";

import { type ReactNode, type Ref, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { Icon } from "../icon";
import styles from "./index.module.css";

interface FaceProps {
  readonly name: "front" | "back";
  readonly isAway: boolean;
  readonly label: string;
  readonly turner: Ref<HTMLButtonElement>;
  readonly onTurn: () => void;
  readonly children: ReactNode;
}

function Face({ name, isAway, label, turner, onTurn, children }: FaceProps) {
  return (
    <div className={styles.face} data-face={name} inert={isAway}>
      <div className={styles.content}>{children}</div>
      <button ref={turner} type="button" className={styles.turner} onClick={onTurn}>
        <Icon name="changes" />
        {label}
      </button>
    </div>
  );
}

interface FlipProps {
  readonly side: "start" | "middle" | "end";
  readonly isChosen: boolean;
  readonly front: ReactNode;
  readonly back: ReactNode;
  readonly labels: { readonly open: string; readonly close: string };
}

/** The two faces of the card. The one that is turned away takes no focus, and the focus goes round with the card. */
export function Flip({ side, isChosen, front, back, labels }: FlipProps) {
  const [isTurned, setIsTurned] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const turn = () => {
    flushSync(() => {
      setIsTurned(!isTurned);
    });
    (isTurned ? opener : closer).current?.focus({ preventScroll: true });
  };
  return (
    <div className={styles.root} data-side={side} data-chosen={isChosen} data-turned={isTurned}>
      <Face name="front" isAway={isTurned} label={labels.open} turner={opener} onTurn={turn}>
        {front}
      </Face>
      <Face name="back" isAway={!isTurned} label={labels.close} turner={closer} onTurn={turn}>
        {back}
      </Face>
    </div>
  );
}
