import { lerp, MEASURES, span, story } from "@/story/story";

const TOP = 2.4;
const REST = 0.88;

/** The place of measure `n` once STRATA has put it in order: three across, or two on a narrow screen. */
export const measureSpot = (n: number): { x: number; y: number; size: number } =>
  story.narrow
    ? { x: n === MEASURES - 1 ? 0 : (n % 2) * 2.5 - 1.25, y: 2.3 - Math.floor(n / 2) * 1.42, size: 1.04 }
    : { x: ((n % 3) - 1) * 2.2, y: 1.15 - Math.floor(n / 3) * 1.45, size: 1 };

/** The goal is one of the nine measures. It turns over to become the blue card, then holds the top of the scene. */
export const goalAt = (t: number, out: { x: number; y: number; scale: number }) => {
  const up = span(t, 1.8, 2.06);
  const from = measureSpot(0);
  out.x = lerp(from.x, 0, up);
  out.y = lerp(from.y, TOP, up);
  out.scale = lerp(0.42 * from.size, REST, up);
  return out;
};
/** The half turn from white measure to blue goal, 0..1. */
export const turned = (t: number): number => span(t, 1.76, 1.98);
