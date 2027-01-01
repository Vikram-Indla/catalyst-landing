import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Mesh } from "three";

import { figuresIn } from "@/shared/functions/figures/figures";

import { type Align, Inscription, shiftOf } from "../kit/ink";
import type { Ink } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useMade } from "../kit/use-act";
import type { Point } from "./slab";

interface LabelProps {
  readonly text: string;
  readonly size?: number | undefined;
  readonly at?: Point | undefined;
  readonly align?: Align | undefined;
  readonly ink?: Ink | undefined;
  readonly weight?: number | undefined;
  readonly isRtl?: boolean | undefined;
  readonly room?: number | undefined;
}

const newInscription = () => new Inscription();

/** Text inside the scene in the page's own font, drawn once and shown on a flat strip, so it stays sharp. `isRtl` is for text in the other language, and longer text than `room` is written smaller. */
export function Label({
  text,
  size = 0.1,
  at = [0, 0, 0],
  align = "left",
  ink = "text",
  weight = 500,
  isRtl: ownWay,
  room = Infinity,
}: LabelProps) {
  const [x, y, z] = at;
  const { isRtl: pageWay } = useSetting();
  const isRtl = ownWay ?? pageWay;
  const inscription = useMade(newInscription);
  const mesh = useRef<Mesh>(null);
  const [hasFonts, setHasFonts] = useState(false);
  useEffect(() => {
    let isHere = true;
    void document.fonts.ready.then(() => {
      if (isHere) setHasFonts(true);
    });
    return () => {
      isHere = false;
    };
  }, []);
  useLayoutEffect(() => {
    inscription.forget();
    const written = figuresIn(isRtl ? "ar" : "en", text);
    inscription.write({ text: written, weight, align: "center", isRtl }, ink);
    const [asked] = inscription.sizeFor(size);
    const [wide, tall] = inscription.sizeFor(size * Math.min(1, room / asked));
    mesh.current?.scale.set(wide, tall, 1);
    mesh.current?.position.set(x + shiftOf(align, wide), y, z);
  }, [inscription, text, weight, isRtl, ink, size, align, room, x, y, z, hasFonts]);
  return (
    <mesh ref={mesh} material={inscription.material} renderOrder={2}>
      <planeGeometry />
    </mesh>
  );
}
