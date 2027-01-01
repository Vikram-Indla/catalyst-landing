import { formatNumber, formatTenths } from "@catalyst/design-system";
import { useEffect } from "react";
import type { Mesh } from "three";

import { figuresIn } from "@/shared/functions/figures/figures";

import { type Align, Inscription, shiftOf } from "../kit/ink";
import type { Ink } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct, useMade } from "../kit/use-act";
import type { Point } from "./slab";

interface CountProps {
  readonly value: (t: number) => number | string;
  readonly hasTenths?: boolean | undefined;
  readonly size?: number | undefined;
  readonly at?: Point | undefined;
  readonly align?: Align | undefined;
  readonly ink?: Ink | undefined;
}

const newFigure = () => new Inscription(384);
const newSentence = () => new Inscription(1792);

function written(value: number | string, hasTenths: boolean): string {
  if (typeof value === "string") return value;
  return hasTenths ? formatTenths(value * 10) : formatNumber(Math.round(value));
}

/** A number that counts, or words that are typed, as the story plays. It is drawn again only when it changes. */
export function Count({
  value,
  hasTenths = false,
  size = 0.1,
  at = [0, 0, 0],
  align = "left",
  ink = "text",
}: CountProps) {
  const { isRtl } = useSetting();
  const isSentence = typeof value(0) === "string";
  const inscription = useMade(isSentence ? newSentence : newFigure);
  useEffect(() => {
    void document.fonts.ready.then(() => {
      inscription.forget();
    });
  }, [inscription]);
  const figure = useAct<Mesh>((_, t) => {
    const text = figuresIn(isRtl ? "ar" : "en", written(value(t), hasTenths));
    const weight = isSentence ? 450 : 653;
    inscription.write({ text, weight, align, isRtl: isSentence && isRtl }, ink);
  });
  const [wide, tall] = inscription.sizeFor(size);
  const [x, y, z] = at;
  return (
    <mesh
      ref={figure}
      material={inscription.material}
      position={[x + shiftOf(align, wide), y, z]}
      renderOrder={2}
    >
      <planeGeometry args={[wide, tall]} />
    </mesh>
  );
}
