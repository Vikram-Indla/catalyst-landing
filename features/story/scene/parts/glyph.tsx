import type { IconName } from "@catalyst/design-system";
import { useCallback } from "react";

import { Emblem } from "../kit/emblem";
import type { Ink } from "../kit/palette";
import { useMade } from "../kit/use-act";
import type { Point } from "./slab";

interface GlyphProps {
  readonly icon: IconName;
  readonly size?: number | undefined;
  readonly ink?: Ink | undefined;
  readonly at?: Point | undefined;
}

/** One of Catalyst's own icons, flat on the scene. */
export function Glyph({ icon, size = 0.2, ink = "text", at = [0, 0, 0] }: GlyphProps) {
  const emblem = useMade(useCallback(() => new Emblem(icon, ink), [icon, ink]));
  return (
    <mesh material={emblem.material} position={at} scale={[size, size, 1]} renderOrder={2}>
      <planeGeometry />
    </mesh>
  );
}
