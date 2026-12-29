import { nth } from "@/shared/functions/list/list";

import { lerp, span } from "./easing";

const shots = [
  { at: 0, zoom: 1 },
  { at: 1.3, zoom: 0.94 },
  { at: 1.95, zoom: 1.03 },
  { at: 2.8, zoom: 0.97 },
  { at: 3.6, zoom: 1.02 },
  { at: 4.6, zoom: 0.95 },
  { at: 5.6, zoom: 1.02 },
  { at: 6.6, zoom: 0.96 },
  { at: 7.4, zoom: 1.03 },
  { at: 8.4, zoom: 0.97 },
  { at: 9.7, zoom: 1.03 },
  { at: 10.4, zoom: 0.98 },
] as const;

/** How near the camera stands at a moment of the story: it steps back for what is wide and leans in for one thing. */
export function zoomAt(t: number): number {
  const next = shots.findIndex(({ at }) => at > t);
  if (next === -1) return nth(shots, shots.length - 1).zoom;
  const [from, to] = [nth(shots, Math.max(0, next - 1)), nth(shots, next)];
  return lerp(from.zoom, to.zoom, span(t, from.at, to.at));
}
