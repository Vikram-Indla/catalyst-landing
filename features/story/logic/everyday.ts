import { span } from "./easing";

interface Hub {
  readonly figure: number;
  readonly status: "good" | "planned" | "yes" | "pass" | "live" | "fixed" | "doing" | "linked";
}

/** The eight hubs around STRATA, in the order of `hubs` in the messages: the figure of each and how it stands. */
export const hubs: readonly Hub[] = [
  { figure: 48, status: "good" },
  { figure: 3, status: "planned" },
  { figure: 8, status: "yes" },
  { figure: 32, status: "pass" },
  { figure: 4, status: "live" },
  { figure: 1, status: "fixed" },
  { figure: 20, status: "doing" },
  { figure: 35, status: "linked" },
];

/** How many hubs stand beside each other. */
export const hubsAcross = 4;

/** How far hub `n` has come up. */
export function risenAt(n: number, t: number): number {
  return span(t, 8.96 + n * 0.04, 9.18 + n * 0.04) * (1 - span(t, 9.84, 9.98));
}

/** The place of hub `n`. */
export function hubSpot(n: number): { readonly x: number; readonly y: number } {
  const row = Math.floor(n / hubsAcross);
  return { x: ((n % hubsAcross) - (hubsAcross - 1) / 2) * 1.68, y: 0.35 - row * 1.95 };
}
