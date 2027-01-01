import type { ReactNode } from "react";

import { Tilt } from "../product-window/tilt.client";
import { Flip } from "./flip.client";

interface FlipCardProps {
  readonly side: "start" | "middle" | "end";
  readonly isChosen: boolean;
  readonly front: ReactNode;
  readonly back: ReactNode;
  readonly labels: { readonly open: string; readonly close: string };
}

/** A card that stands in space, leans towards the mouse, and turns over to show what is on its back. `side` is its place among three, which face each other a little. */
export function FlipCard(props: FlipCardProps) {
  return (
    <Tilt>
      <Flip {...props} />
    </Tilt>
  );
}
