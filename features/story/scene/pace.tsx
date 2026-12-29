import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

import { slowFrame } from "../logic/quality";

const watched = 90;

interface PaceProps {
  readonly onSlow: () => void;
}

/** Watches how long the frames take, and says so once when they come too slowly. */
export function Pace({ onSlow }: PaceProps) {
  const seen = useRef({ frames: 0, seconds: 0 });
  useFrame((_, seconds) => {
    const { current } = seen;
    if (current.frames > watched || seconds > 0.25) return;
    current.frames += 1;
    current.seconds += seconds;
    if (current.frames > watched && current.seconds / watched > slowFrame) onSlow();
  });
  return null;
}
