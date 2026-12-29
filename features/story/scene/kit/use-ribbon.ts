import { useEffect, useMemo } from "react";

import { Ribbon } from "./ribbon";

/** A line of `steps` parts for one piece of the scene, freed when that piece goes. */
export function useRibbon(steps: number, thick: number): Ribbon {
  const line = useMemo(() => new Ribbon(steps, thick), [steps, thick]);
  useEffect(
    () => () => {
      line.geometry.dispose();
    },
    [line],
  );
  return line;
}
