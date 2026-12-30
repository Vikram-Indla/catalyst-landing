import type { IconName } from "@catalyst/design-system";

import type { Tone } from "../kit/palette";
import { Glyph } from "./glyph";
import { type Point, Slab } from "./slab";

/** What kind of thing something is: its icon and the colour behind it. */
export interface Mark {
  readonly icon: IconName;
  readonly tone: Tone;
}

interface BadgeProps {
  readonly mark: Mark;
  readonly size?: number | undefined;
  readonly at?: Point | undefined;
}

/** An icon on a small coloured tile, as Catalyst shows the kind of a work item. */
export function Badge({ mark: { icon, tone }, size = 0.3, at = [0, 0, 0] }: BadgeProps) {
  const isDark = tone === "purple" || tone === "red" || tone === "blue";
  return (
    <group position={at}>
      <Slab size={[size, size, 0.05]} round={size * 0.24} tone={tone} />
      <Glyph
        icon={icon}
        size={size * 0.62}
        ink={isDark ? "on-badge" : "on-tone"}
        at={[0, 0, 0.03]}
      />
    </group>
  );
}
