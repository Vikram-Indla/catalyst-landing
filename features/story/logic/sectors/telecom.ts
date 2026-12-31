import { range } from "@/shared/functions/list/list";

import { along } from "../along";
import { ramp, span } from "../easing";

/** The sites the licence asks for, those on air at first, and how many of them one mast of the picture stands for. */
export const sites = { asked: 200, first: 120, each: 5 } as const;

/** What the waiting sites wait for: a permit, equipment, power. */
export const waits = [40, 25, 15] as const;

/** Complaints for every 1,000 customers, before and after, and the line between them in scene units. */
export const complaints = {
  before: 42,
  after: 17,
  line: [1.8, 1.72, 1.8, 1.5, 1.12, 0.86, 0.73],
} as const;

/** The days of the month the story turns on. */
export const days = { asked: 1, ready: 20, launch: 25, month: 30 } as const;

/** One mast: its place on the map and, when it waits, what for and its place among those. */
export interface MastPlace {
  readonly n: number;
  readonly wait?: { readonly group: number; readonly place: number };
}

const inGroup = waits.map((count) => count / sites.each);

function waitOf(n: number): MastPlace["wait"] {
  let place = (n * 7 + 3) % 40;
  for (const [group, count] of inGroup.entries()) {
    if (place < count) return { group, place };
    place -= count;
  }
  return undefined;
}

/** The forty masts of the map. */
export const masts: readonly MastPlace[] = range(sites.asked / sites.each).map((n) => {
  const wait = waitOf(n);
  return wait === undefined ? { n } : { n, wait };
});

/** A mast's place on the map. */
export function mapAt(n: number) {
  return { x: ((n % 10) - 4.5) * 0.65, y: 0.95 - Math.floor(n / 10) * 0.98 };
}

/** A waiting mast's place among those that wait for the same thing. */
export function groupAt({ group, place }: NonNullable<MastPlace["wait"]>) {
  return {
    x: (group - 1) * 2.3 + ((place % 2) * 2 - 1) * 0.42,
    y: -2.3 + Math.floor(place / 2) * 0.86,
  };
}

/** The moment a mast comes on air once its permit is there, and the moment on the last map. */
export function litAt({ group, place }: NonNullable<MastPlace["wait"]>) {
  return {
    permit: group === 0 ? 2.52 + place * 0.016 : Infinity,
    end: 5.1 + (group * 5 + place) * 0.022,
  };
}

/** How many sites are on air. */
export function onAirAt(t: number): number {
  return sites.first + (sites.asked - sites.first) * ramp(t, 5.1, 5.5);
}

/** The day of the month the launch is planned for. */
export function launchAt(t: number): number {
  return along(t, days.asked, [3.26, days.launch]);
}

/** Complaints at a moment of the story. */
export function complaintsAt(t: number): number {
  return complaints.before + (complaints.after - complaints.before) * span(t, 4.2, 4.56);
}
