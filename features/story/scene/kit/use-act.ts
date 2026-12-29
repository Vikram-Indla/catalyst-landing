import { useFrame } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo, useRef } from "react";

import { story } from "../../logic/state";

/**
 * Moves one object of the scene every frame: `act` gets the object, the story's time and the seconds that pass on
 * their own (0 when the visitor asks for less motion). Give the ref to the object.
 */
export function useAct<Item>(
  act: (item: Item, t: number, seconds: number) => void,
): RefObject<Item | null> {
  const item = useRef<Item>(null);
  useFrame(({ clock }) => {
    if (item.current !== null) act(item.current, story.t, story.isStill ? 0 : clock.elapsedTime);
  });
  return item;
}

/** Makes something the graphics card holds once, and frees it when the part goes. `make` must not change. */
export function useMade<Item extends { dispose: () => void }>(make: () => Item): Item {
  const item = useMemo(() => make(), [make]);
  useEffect(
    () => () => {
      item.dispose();
    },
    [item],
  );
  return item;
}

/** Shows an object once it has grown enough to see, at the height it has grown to. */
export function unfold(
  item: { visible: boolean; scale: { setY: (y: number) => void } },
  k: number,
): void {
  item.visible = k > 0.01;
  item.scale.setY(Math.max(0.001, k));
}
