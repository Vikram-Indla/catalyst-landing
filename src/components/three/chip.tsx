import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { type Group, MeshBasicMaterial } from "three";

import { story } from "@/story/story";

import { rbox } from "./kit";
import { Label } from "./label";

/** Catalyst-One's status lozenges: the same colours in both themes, with dark words. */
const FILL = { good: 0xb3df72, info: 0x8fb8f6, bad: 0xfd9891, warn: 0xfbc828, idle: 0xdddee1 } as const;
export type ChipTone = keyof typeof FILL;

export interface ChipState {
  readonly text: string;
  readonly tone: ChipTone;
}

interface ChipProps {
  readonly states: readonly ChipState[];
  /** Which state shows now. -1 hides the chip. */
  readonly now?: () => number;
  readonly at?: readonly [number, number, number];
  readonly size?: number;
  readonly align?: "start" | "center" | "end";
}

const wide = (text: string, size: number) => text.length * size * (story.rtl ? 0.68 : 0.8) + size * 1.5;

/** A status, as a small solid lozenge. It gives a little push when the status changes. */
export function Chip({ states, now, at = [0, 0, 0], size = 0.078, align = "center" }: ChipProps) {
  const group = useRef<Group>(null);
  const shown = useRef(-2);
  const push = useRef(0);
  const fills = useMemo(() => states.map((state) => new MeshBasicMaterial({ color: FILL[state.tone] })), [states]);
  useEffect(() => () => fills.forEach((fill) => fill.dispose()), [fills]);

  useFrame((_, delta) => {
    if (!group.current) return;
    const next = now ? now() : 0;
    if (next !== shown.current) {
      if (shown.current >= 0 && next >= 0 && !story.reduced) push.current = 1;
      shown.current = next;
      group.current.children.forEach((child, i) => (child.visible = i === next));
    }
    push.current = Math.max(0, push.current - delta * 3);
    group.current.scale.setScalar(1 + Math.sin(push.current * Math.PI) * 0.18);
  });

  const side = align === "center" ? 0 : align === "start" ? 1 : -1;
  return (
    <group ref={group} position={at}>
      {states.map((state, i) => {
        const width = wide(state.text, size);
        return (
          <group key={state.text} position={[(side * width) / 2, 0, 0]} visible={i === 0}>
            <mesh geometry={rbox(Math.round(width * 100) / 100, size * 2.1, 0.03, 0.04)} material={fills[i]} />
            <Label text={state.text} size={size} weight={650} color="onTone" align="center" at={[0, 0, 0.018]} />
          </group>
        );
      })}
    </group>
  );
}
