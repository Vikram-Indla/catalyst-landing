import { useFrame } from "@react-three/fiber";
import { type ReactNode, useRef } from "react";
import type { Group } from "three";

import { during, story } from "@/story/story";

interface ShowProps {
  readonly from: number;
  readonly to: number;
  readonly at?: readonly [number, number, number];
  readonly children: ReactNode;
}

/** Brings a part of the scene in at one moment of the story and takes it away at another. */
export function Show({ from, to, at = [0, 0, 0], children }: ShowProps) {
  const group = useRef<Group>(null);
  useFrame(() => {
    if (!group.current) return;
    const k = during(story.t, from, to);
    group.current.visible = k > 0.01;
    group.current.scale.set(0.9 + k * 0.1, Math.max(0.001, k), 1);
  });
  return (
    <group ref={group} position={at} visible={false}>
      {children}
    </group>
  );
}
