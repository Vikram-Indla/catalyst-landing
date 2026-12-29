import { useEffect, useState } from "react";

import { canDraw3d, type Quality, qualityFor } from "./quality";

function whenIdle(start: () => void): () => void {
  if (!("requestIdleCallback" in window)) {
    const timer = setTimeout(start, 300);
    return () => {
      clearTimeout(timer);
    };
  }
  const idle = window.requestIdleCallback(start, { timeout: 1200 });
  return () => {
    window.cancelIdleCallback(idle);
  };
}

/** How finely to draw the scene, once the page has had its first quiet moment; nothing where 3D does not work. */
export function useQuality(): Quality | undefined {
  const [quality, setQuality] = useState<Quality>();
  useEffect(
    () =>
      whenIdle(() => {
        if (!canDraw3d()) return;
        setQuality(
          qualityFor({
            dpr: window.devicePixelRatio,
            cores: navigator.hardwareConcurrency,
            isTouch: matchMedia("(pointer: coarse)").matches,
          }),
        );
      }),
    [],
  );
  return quality;
}
