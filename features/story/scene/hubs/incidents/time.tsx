import type { Mesh } from "three";

import { figuresIn } from "@/shared/functions/figures/figures";

import { Inscription } from "../../kit/ink";
import { useSetting } from "../../kit/setting";
import { useAct, useMade } from "../../kit/use-act";

interface TimeProps {
  readonly value: (t: number) => string;
  readonly size: number;
}

const newFace = () => new Inscription(560);

/** A time that runs with the story, centred like the face of a clock. */
export function Time({ value, size }: TimeProps) {
  const { isRtl } = useSetting();
  const face = useMade(newFace);
  const figure = useAct<Mesh>((_, t) => {
    const text = figuresIn(isRtl ? "ar" : "en", value(t));
    face.write({ text, weight: 653, align: "center", isRtl: false }, "text");
  });
  return (
    <mesh ref={figure} material={face.material} renderOrder={2}>
      <planeGeometry args={[...face.sizeFor(size)]} />
    </mesh>
  );
}
