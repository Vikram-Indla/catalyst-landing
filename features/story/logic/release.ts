import { nth } from "@/shared/functions/list/list";

import { span } from "./easing";

const gates = [6.42, 6.54, 6.66] as const;

/** How far sign-off `gate` has gone, 0 waiting to 1 approved. */
export function gateOpen(gate: number, t: number): number {
  const from = nth(gates, gate);
  return span(t, from, from + 0.1);
}

/** How far the release has travelled, 0 to 1. */
export function releaseShare(t: number): number {
  return span(t, 6.44, 6.84);
}

/** Where the bundle of six stands on its way past the three sign-offs. */
export function deckX(t: number): number {
  return -2.3 + 4.3 * releaseShare(t);
}
