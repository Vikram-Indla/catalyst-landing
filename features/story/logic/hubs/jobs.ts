import type { HubSlug } from "@/shared/functions/hubs/hubs";
import { nth } from "@/shared/functions/list/list";

import { during, span } from "../easing";
import { glideThrough } from "../glidepath";
import type { kinds } from "../kinds";
import { heightAt } from "./course";

type Spot = readonly [x: number, y: number];

interface Way {
  readonly z?: number;
  readonly size?: number;
  readonly tilt?: number;
  readonly turn?: number;
}

/** A moment of the robot's way: where it is then, and from then on how deep, how large and how turned. */
export type Stop = readonly [at: number, x: number, y: number, way?: Way];

/** Something that flies from one spot to another; without a spot it leaves the robot's hand, or comes to it. */
export interface Parcel {
  readonly at: number;
  readonly tone: "sky" | "red" | "green";
  readonly from?: Spot;
  readonly to?: Spot;
  readonly stays?: boolean;
  readonly mark?: keyof typeof kinds;
}

/** What the robot does in a hub's story. It does not come the same way twice. */
export interface Job {
  readonly stops: readonly Stop[];
  readonly works: readonly [from: number, to: number];
  readonly holds: "page" | "lens" | "pencil" | undefined;
  readonly parcels: readonly Parcel[];
}

const half = Math.PI;
const send = (...drops: readonly (readonly [at: number, x: number, y: number])[]) =>
  drops.map(([at, x, y]): Parcel => ({ at, tone: "sky", to: [x, y] }));
const ride = (at: number, x: number): Stop => [
  at,
  x,
  heightAt(x) + 0.72,
  { tilt: Math.cos(x * 1.1) * 0.3 },
];

/** The robot's part in each hub, around the steps whose words name the AI. */
export const jobs: Readonly<Record<HubSlug, readonly Job[]>> = {
  projects: [
    {
      stops: [
        [1.04, -3.2, 5.6, { tilt: 0.3 }],
        [1.2, 2.3, 2.7],
        [1.32, -2.4, 1.1],
        [1.43, 2.4, 0],
        [1.53, -1.6, -1.3],
        [1.62, 0, -2.15, { tilt: 0 }],
        [1.88, 0, -2.15],
        [2.04, 0.4, -5.8, { turn: half * 2 }],
      ],
      works: [1.1, 1.58],
      holds: undefined,
      parcels: send(
        [1.22, 2.25, 0],
        [1.3, -2.25, 0],
        [1.38, 0, 0],
        [1.45, 2.25, -0.6],
        [1.52, -2.25, -1.2],
      ),
    },
  ],
  products: [
    {
      stops: [
        [3.08, -5.8, 0.6],
        ride(3.2, -3.2),
        ride(3.28, -1.9),
        ride(3.36, -0.5),
        ride(3.44, 0.9),
        ride(3.52, 2),
        [3.6, 2.5, 1.75, { tilt: 0 }],
        [4.06, 2.5, 1.75],
        [4.2, 2.1, 2.7, { turn: half * 2 }],
        [4.4, 2.75, -1.75, { size: 0.9 }],
        [4.9, 2.75, -1.75],
        [5.06, 5.8, -3.4],
      ],
      works: [3.1, 3.58],
      holds: undefined,
      parcels: send([3.22, -2.4, 1.1], [3.31, -1.2, -1.4], [3.4, 0, 1.2], [3.5, 1.2, -1.2]),
    },
  ],
  ideas: [
    {
      stops: [
        [4.06, 1.4, -1.6, { z: -0.6, size: 0.9 }],
        [4.16, 1.4, -1.6],
        [4.26, 2.95, -1.35, { tilt: -0.4 }],
        [4.3, 2.95, -1.35],
        [4.36, 2.3, -1.8, { tilt: 0, z: 0.9 }],
        [4.52, -2.5, -1.9],
        [4.64, -1.3, 1.5],
        [4.9, -1.3, 1.5],
        [5.04, -4.5, 5.2, { tilt: 0.5 }],
      ],
      works: [4.3, 4.6],
      holds: "pencil",
      parcels: [],
    },
  ],
  tests: [
    {
      stops: [
        [4.34, 1.2, -5.8],
        [4.56, 0.9, -1.9, { size: 0.75, z: 1.1 }],
        [4.92, 0.9, -1.9],
        [5.1, 2.6, -1.9],
        [5.2, -2.5, -1.2],
        [5.3, 2.5, -0.3],
        [5.4, -2.5, 0.6],
        [5.5, 0.5, 1.5],
        [5.6, -2.8, 2, { size: 0.8 }],
        [7, -2.8, 2],
      ],
      works: [4.5, 5.55],
      holds: undefined,
      parcels: [
        { at: 5.24, tone: "green", mark: "done", to: [1.3, -1.35], stays: true },
        { at: 5.32, tone: "green", mark: "done", to: [-1.3, -1.35], stays: true },
        { at: 5.4, tone: "green", mark: "done", to: [-1.3, -2.05], stays: true },
        { at: 5.48, tone: "green", mark: "done", to: [1.3, -2.05], stays: true },
      ],
    },
  ],
  releases: [
    {
      stops: [
        [5, -6, 7, { z: -16, turn: -half * 4 }],
        [5.2, 4.2, 4, { z: -7 }],
        [5.38, -1.2, 1.1, { z: 0.9, turn: 0 }],
        [5.48, 1.9, 0.5],
        [7, 1.9, 0.5],
      ],
      works: [5.3, 5.56],
      holds: "pencil",
      parcels: [],
    },
  ],
  incidents: [
    {
      stops: [
        [5.14, -2.58, -5.6, { z: -0.75 }],
        [5.26, -2.58, 0.5],
        [5.32, -2.07, -0.9],
        [5.38, -1.55, 0.9],
        [5.43, -1.03, -0.9],
        [5.48, -0.52, 0.5],
        [5.55, 0.7, 0.7, { z: 0.4 }],
        [5.62, 1.85, 0.05, { z: 0.9 }],
        [7, 1.85, 0.05],
      ],
      works: [5.2, 5.58],
      holds: "lens",
      parcels: [
        { at: 5.3, tone: "red", mark: "urgent", from: [-2.6, 0.2] },
        { at: 5.4, tone: "red", mark: "urgent", from: [-1.6, 0.6] },
        { at: 5.5, tone: "red", mark: "urgent", from: [-0.5, 0.2] },
      ],
    },
  ],
  tasks: [
    {
      stops: [
        [3.06, 2.4, 5.8, { tilt: half }],
        [3.24, 1.2, 1.2],
        [3.34, 1.2, 0.95],
        [3.43, 1.9, 0.45, { tilt: 0 }],
        [3.5, 0.95, 0.1],
        [3.57, 1.95, -0.3],
        [3.64, 1.6, -0.5],
        [3.88, 1.6, -0.5],
        [4.04, 2.2, 6, { turn: half * 4 }],
      ],
      works: [3.1, 3.6],
      holds: "pencil",
      parcels: [],
    },
  ],
  folio: [
    {
      stops: [
        [1.06, -3, -5.6],
        [1.2, -2, -2.1, { tilt: 0.2 }],
        [1.29, 2, -1.5],
        [1.38, -1.9, -0.8],
        [1.47, 2, -0.1],
        [1.56, 2.3, 0.9, { tilt: 0 }],
        [1.88, 2.3, 0.9],
        [2.04, 5.8, 2.2],
      ],
      works: [1.1, 1.52],
      holds: "lens",
      parcels: [],
    },
    {
      stops: [
        [5.02, 5.8, -2.6],
        [5.18, 2.5, -1],
        [5.28, 0, -0.5, { z: 2.4 }],
        [5.38, -2.6, 0.1, { z: 0 }],
        [5.48, 0, 0.8, { z: -2.6 }],
        [5.6, 2.6, -0.5, { z: 0.9 }],
        [7, 2.6, -0.5],
      ],
      works: [5.1, 5.58],
      holds: undefined,
      parcels: [],
    },
  ],
};

const standing = { z: 0.9, size: 1, tilt: 0, turn: 0 } as const;

function alongWay(stops: readonly Stop[], key: keyof typeof standing, t: number): number {
  let held: number = standing[key];
  const marks = stops.map(([at, , , way]) => {
    held = way?.[key] ?? held;
    return [at, held] as const;
  });
  return glideThrough(marks, t);
}

/** Where the robot is at a moment, how large and how turned. Outside its way it is not there. */
export function placeAt({ stops }: Job, t: number) {
  const isHere = t > nth(stops, 0)[0] && t < nth(stops, stops.length - 1)[0];
  return {
    x: glideThrough(
      stops.map(([at, x]) => [at, x]),
      t,
    ),
    y: glideThrough(
      stops.map(([at, , y]) => [at, y]),
      t,
    ),
    z: alongWay(stops, "z", t),
    size: isHere ? alongWay(stops, "size", t) : 0,
    tilt: alongWay(stops, "tilt", t),
    turn: alongWay(stops, "turn", t),
  };
}

/** How busy the robot is at a moment, and how glad once its job is done. */
export function doingAt({ works: [from, to] }: Job, t: number) {
  return { work: during(t, from, to - 0.1), glad: span(t, to, to + 0.1) };
}
