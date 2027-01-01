import { nth } from "@/shared/functions/list/list";

import type { HubSlug } from "@/shared/functions/hubs/hubs";

import { during, lerp, span } from "../easing";

type Spot = readonly [x: number, y: number];

/** A small sheet that flies from one spot to another; without a spot it leaves the robot's hand, or comes to it. */
export interface Parcel {
  readonly at: number;
  readonly tone: "sky" | "red";
  readonly from?: Spot;
  readonly to?: Spot;
}

/** What the robot does in one step of a hub's story. */
export interface Job {
  readonly stops: readonly (readonly [at: number, x: number, y: number])[];
  readonly until: number;
  readonly busyTo?: number;
  readonly size: number;
  readonly holds: "page" | "lens" | "pencil" | undefined;
  readonly parcels: readonly Parcel[];
}

const send = (at: number, ...spots: readonly Spot[]): readonly Parcel[] =>
  spots.map((to, n) => ({ at: at + n * 0.06, tone: "sky", to }));

/** The robot's job in each hub, where Catalyst has AI for it: the steps whose words name the AI. */
export const jobs: Readonly<Record<HubSlug, readonly Job[]>> = {
  projects: [
    {
      stops: [
        [1.06, -3.4, -2.6],
        [1.24, -2.25, -2.05],
        [1.52, 0, -2.05],
      ],
      until: 1.9,
      size: 0.95,
      holds: undefined,
      parcels: send(1.2, [-2.25, 0], [0, 0], [2.25, 0], [-2.25, -0.6], [0, -0.6]),
    },
  ],
  products: [
    {
      stops: [
        [3.1, -3.8, -2.6],
        [3.34, -2.85, -2],
      ],
      until: 3.9,
      size: 0.95,
      holds: undefined,
      parcels: send(3.34, [-2.4, 1.1], [-1.2, -1.4], [0, 1.2], [1.2, -1.2]),
    },
  ],
  ideas: [
    {
      stops: [
        [4.12, -3.8, 2.6],
        [4.36, -1.9, 1.75],
      ],
      until: 4.9,
      size: 0.95,
      holds: "page",
      parcels: [],
    },
  ],
  tests: [
    {
      stops: [
        [5.02, -3.8, 2.6],
        [5.2, -2.2, 2.42],
      ],
      busyTo: 5.5,
      until: 7,
      size: 0.85,
      holds: undefined,
      parcels: [],
    },
  ],
  releases: [
    {
      stops: [
        [5.12, 4, 1.2],
        [5.36, 1.85, 0.35],
      ],
      until: 7,
      size: 1,
      holds: "page",
      parcels: [],
    },
  ],
  incidents: [
    {
      stops: [
        [5.1, 4, 0.9],
        [5.34, 1.9, 0.08],
      ],
      until: 7,
      size: 1,
      holds: "lens",
      parcels: [-2.6, -1.56, -0.52].map((x, n) => ({
        at: 5.34 + n * 0.06,
        tone: "red",
        from: [x, 0.2],
      })),
    },
  ],
  tasks: [
    {
      stops: [
        [3.1, 4, -0.6],
        [3.3, 1.75, -0.25],
      ],
      until: 3.9,
      size: 1.05,
      holds: "pencil",
      parcels: [],
    },
  ],
  folio: [
    {
      stops: [
        [1.06, 4, -2.4],
        [1.24, 2, -1.9],
        [1.46, 2, -0.55],
      ],
      until: 1.92,
      size: 0.95,
      holds: "lens",
      parcels: [],
    },
    {
      stops: [
        [5.06, -4, 0.6],
        [5.26, -2.55, -0.4],
      ],
      until: 7,
      size: 1,
      holds: undefined,
      parcels: [],
    },
  ],
};

/** Where the robot is at a moment, and how large. */
export function placeAt({ stops, until, size }: Job, t: number) {
  const [start] = nth(stops, 0);
  let [, x, y] = nth(stops, 0);
  stops.slice(1).forEach(([at, nextX, nextY], n) => {
    const k = span(t, nth(stops, n)[0], at);
    [x, y] = [lerp(x, nextX, k), lerp(y, nextY, k)];
  });
  return {
    x,
    y,
    size: size * Math.min(span(t, start, start + 0.1), 1 - span(t, until, until + 0.1)),
  };
}

/** How busy the robot is at a moment, and how glad once its job is done. */
export function doingAt({ stops, parcels, busyTo = 0 }: Job, t: number) {
  const [start] = nth(stops, 0);
  const done = Math.max(busyTo, ...stops.map(([at]) => at), ...parcels.map(({ at }) => at)) + 0.08;
  return { work: during(t, start, done), glad: span(t, done + 0.02, done + 0.14) };
}
