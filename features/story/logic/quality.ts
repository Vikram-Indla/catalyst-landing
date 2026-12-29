/** What a device can draw smoothly. */
export interface Quality {
  readonly maxDpr: number;
  readonly hasShadows: boolean;
}

interface Device {
  readonly dpr: number;
  readonly cores: number;
  readonly isTouch: boolean;
}

/** How finely to draw on a device: a phone or a small computer gets fewer pixels and no shadows. */
export function qualityFor({ dpr, cores, isTouch }: Device): Quality {
  if (cores <= 2) return { maxDpr: 1, hasShadows: false };
  return isTouch
    ? { maxDpr: Math.min(dpr, 1.5), hasShadows: false }
    : { maxDpr: Math.min(dpr, 1.75), hasShadows: true };
}

/** The slowest a frame may be on average, in seconds, before the scene is drawn with fewer pixels. */
export const slowFrame = 1 / 32;

/** Whether the browser can draw in 3D. */
export function canDraw3d(): boolean {
  const canvas = document.createElement("canvas");
  return canvas.getContext("webgl2") !== null;
}
