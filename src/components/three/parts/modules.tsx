import { tone } from "../kit";
import { type Piece, Pieces } from "./pieces";

const AMBER = 0xeed12b;
const RED = 0xf87168;

const slab = (w: number, d: number, y = -0.1): Piece[] => [
  { size: [w + 0.1, 0.14, d + 0.1], to: [0, y - 0.03, 0], mat: "frame", fixed: true },
  { size: [w, 0.16, d], to: [0, y, 0], mat: "glass", fixed: true },
];

/** A work card lying on a table: a coloured edge, a title line, a second line and an owner. */
const card = (x: number, z: number, settle: number, at: number, key: string, w = 1.2): Piece => ({
  size: [w, 0.09, 0.6],
  to: [x, 0.08, z],
  at,
  settle,
  details: [
    { size: [0.06, 0.1, 0.48], at: [-w / 2 + 0.08, 0.004, 0], mat: "blue", tinted: true },
    { size: [w * 0.55, 0.02, 0.07], at: [-w * 0.06, 0.05, -0.12], mat: "paper" },
    { size: [0.13, 0.03, 0.13], at: [w / 2 - 0.16, 0.05, 0.14], mat: "mute" },
  ],
  captions: [{ text: key, size: 0.075, mono: true, color: "#a9abaf", flat: true, at: [-w / 2 + 0.2, 0.052, 0.12] }],
});

const colX = (c: number) => (c - 1.5) * 1.5;
const rowZ = (r: number) => -0.98 + r * 0.74;

/** Project: the board the cards are dealt onto. */
const PROJECT: readonly Piece[] = [
  ...slab(6.4, 3.8),
  ...[0, 1, 2, 3].map(
    (c): Piece => ({
      size: [1.36, 0.03, 3.5],
      to: [colX(c), -0.01, 0],
      mat: "lane",
      fixed: true,
      captions: [
        {
          text: ["todo", "doing", "review", "done"][c]!,
          size: 0.1,
          weight: 600,
          color: c === 3 ? "#4bce97" : "#e6e7ea",
          flat: true,
          at: [-0.6, 0.03, -1.56],
        },
      ],
    }),
  ),
  card(colX(0), rowZ(0), tone.blue, 0.08, "CAT-118"),
  card(colX(0), rowZ(1), tone.blue, 0.14, "CAT-121"),
  card(colX(1), rowZ(0), tone.blue, 0.2, "CAT-109"),
  card(colX(1), rowZ(1), AMBER, 0.26, "CAT-112"),
  card(colX(1), rowZ(2), tone.blue, 0.3, "CAT-115"),
  card(colX(2), rowZ(0), tone.blue, 0.36, "CAT-104"),
  card(colX(2), rowZ(1), tone.blue, 0.42, "CAT-107"),
  card(colX(3), rowZ(0), tone.green, 0.46, "CAT-098"),
  card(colX(3), rowZ(1), tone.green, 0.52, "CAT-101"),
  card(colX(3), rowZ(2), tone.green, 0.58, "CAT-102"),
];

/** One bar of a roadmap: an initiative with its length in time. */
const span = (lane: number, from: number, length: number, settle: number, at: number, share: string): Piece => ({
  size: [length, 0.12, 0.44],
  to: [-2.9 + from + length / 2, 0.08, -1.2 + lane * 0.8],
  at,
  settle,
  details: [
    { size: [length - 0.08, 0.13, 0.36], at: [0, 0, 0], mat: "blue", tinted: true },
  ],
  captions: [{ text: share, size: 0.11, mono: true, weight: 650, color: "#18191a", flat: true, at: [-length / 2 + 0.14, 0.075, 0] }],
});

/** Product: a roadmap of lanes, with initiatives as bars and milestones along the top. */
const PRODUCT: readonly Piece[] = [
  ...slab(6.4, 3.8),
  ...[0, 1, 2, 3].map(
    (lane): Piece => ({ size: [6, 0.03, 0.62], to: [0, -0.01, -1.2 + lane * 0.8], mat: "lane", fixed: true }),
  ),
  ...[0, 1, 2, 3, 4].map(
    (i): Piece => ({
      size: [0.02, 0.05, 3.3],
      to: [-2.9 + i * 1.45, 0.0, 0],
      mat: "dim",
      fixed: true,
      captions: i < 4 ? [{ text: `Q${i + 1}`, size: 0.1, mono: true, color: "#a9abaf", flat: true, at: [0.08, 0.03, -1.74] }] : [],
    }),
  ),
  span(0, 0, 2.1, tone.green, 0.08, "100%"),
  span(0, 2.3, 2.4, tone.blue, 0.3, "45%"),
  span(1, 0.6, 1.5, tone.green, 0.14, "100%"),
  span(1, 2.3, 3.2, tone.blue, 0.38, "30%"),
  span(2, 0.2, 2.9, tone.blue, 0.2, "80%"),
  span(2, 3.4, 1.8, tone.sky, 0.46, "0%"),
  span(3, 1.4, 2.2, AMBER, 0.26, "55%"),
  span(3, 3.9, 1.6, tone.sky, 0.52, "0%"),
  ...[1.45, 4.35].map(
    (x, i): Piece => ({
      size: [0.26, 0.26, 0.26],
      to: [-2.9 + x, 0.5, -1.72],
      turn: [0, Math.PI / 4, Math.PI / 4],
      mat: "paper",
      at: 0.5 + i * 0.08,
    }),
  ),
];

/** Test: a coverage grid, one tile per case. */
const TEST: readonly Piece[] = [
  { size: [5.5, 3.9, 0.12], to: [0, 0, -0.1], mat: "frame", fixed: true },
  {
    size: [5.4, 3.8, 0.16],
    to: [0, 0, -0.06],
    mat: "glass",
    fixed: true,
    captions: [{ text: "coverage", size: 0.095, weight: 600, at: [-2.47, 1.77, 0.1] }],
  },
  ...Array.from({ length: 24 }, (_, i): Piece => {
    const c = i % 6;
    const r = Math.floor(i / 6);
    const settle = i === 9 ? RED : i === 16 ? AMBER : tone.green;
    return {
      size: [0.74, 0.74, 0.1],
      to: [-2.1 + c * 0.84, 1.26 - r * 0.84, 0.1],
      at: 0.06 + ((c + r * 2) % 9) * 0.06,
      settle,
      details: [
        { size: [0.3, 0.3, 0.04], at: [0, 0.06, 0.06], mat: "green", tinted: true },
      ],
      captions: [{ text: `TC-${String(i + 1).padStart(2, "0")}`, size: 0.07, mono: true, color: "#a9abaf", align: "center", at: [0, -0.25, 0.06] }],
    };
  }),
];

/** Incident: one queue, worst first. */
const INCIDENT: readonly Piece[] = [
  { size: [4.5, 4.1, 0.12], to: [0, 0, -0.1], mat: "frame", fixed: true },
  {
    size: [4.4, 4, 0.16],
    to: [0, 0, -0.06],
    mat: "glass",
    fixed: true,
    captions: [
      { text: "incidents", size: 0.095, weight: 600, at: [-1.95, 1.88, 0.1] },
      { text: "sla", size: 0.08, color: "#a9abaf", align: "end", at: [1.95, 1.88, 0.1] },
    ],
  },
  ...[0, 1, 2, 3, 4].map(
    (i): Piece => ({
      size: [3.9, 0.6, 0.1],
      to: [0, 1.46 - i * 0.73, 0.1],
      at: 0.06 + i * 0.1,
      settle: i < 3 ? tone.green : i === 3 ? AMBER : RED,
      details: [
        { size: [0.1, 0.44, 0.04], at: [-1.8, 0, 0.06], mat: "green", tinted: true },
        { size: [0.26, 0.26, 0.04], at: [-1.48, 0, 0.06], mat: "green", tinted: true },
        { size: [0.7, 0.24, 0.03], at: [1.4, 0, 0.06], mat: "lane" },
      ],
      captions: [
        { text: ["INC-2041", "INC-2038", "INC-2035", "INC-2044", "INC-2046"][i]!, size: 0.11, mono: true, weight: 600, at: [-1.2, 0.1, 0.08] },
        { text: ["SEV 2", "SEV 3", "SEV 3", "SEV 2", "SEV 1"][i]!, size: 0.08, mono: true, color: "#a9abaf", at: [-1.2, -0.12, 0.08] },
        { text: ["00:38", "01:12", "02:05", "00:54", "00:21"][i]!, size: 0.1, mono: true, align: "center", at: [1.4, 0, 0.09] },
      ],
    }),
  ),
];

/** Tasks: one list for the day. */
const TASKS: readonly Piece[] = [
  { size: [4.1, 4.3, 0.12], to: [0, 0, -0.1], mat: "frame", fixed: true },
  { size: [4, 4.2, 0.16], to: [0, 0, -0.06], mat: "glass", fixed: true },
  {
    size: [3.5, 0.02, 0.02],
    to: [0, 1.5, 0.08],
    mat: "dim",
    fixed: true,
    captions: [
      { text: "myTasks", size: 0.15, weight: 650, at: [-1.75, 0.24, 0.02] },
      { text: "tasksDone", size: 0.09, mono: true, color: "#4bce97", align: "end", at: [1.75, 0.24, 0.02] },
    ],
  },
  ...[0, 1, 2, 3, 4, 5].map(
    (i): Piece => ({
      size: [3.5, 0.44, 0.08],
      to: [0, 1.16 - i * 0.56, 0.1],
      at: 0.06 + i * 0.09,
      settle: i < 4 ? tone.green : tone.blue,
      details: [
        { size: [0.24, 0.24, 0.05], at: [-1.5, 0, 0.05], mat: "green", tinted: true },
      ],
      captions: [
        { text: `task${i + 1}`, size: 0.1, color: i < 4 ? "#96999e" : "#e6e7ea", at: [-1.25, 0, 0.05] },
        { text: ["today", "today", "today", "today", "tomorrow", "thursday"][i]!, size: 0.075, color: "#a9abaf", align: "end", at: [1.62, 0, 0.05] },
      ],
    }),
  ),
];

/** One epic becomes work everyone can pick up: the cards are dealt from a single pile into their columns. */
export const Project = () => (
  <Pieces beat={2} motion="deal" pieces={PROJECT} turn={[0.08, -0.24, 0]} origin={[-2.25, 1.9, -1.2]} />
);
/** Ideas become a plan in time: each initiative grows along its lane, then the milestones appear. */
export const Product = () => <Pieces beat={3} motion="grow" pieces={PRODUCT} turn={[0.06, 0.2, 0]} />;
/** Nothing is assumed: every case turns over to show its result, and the failures stay visible. */
export const Test = () => <Pieces beat={5} motion="flip" pieces={TEST} turn={[-0.08, 0.3, 0]} />;
/** It starts mid-alarm: the queue is already shaking red, and clears from the top as each incident is handled. */
export const Incident = () => <Pieces beat={6} motion="calm" pieces={INCIDENT} turn={[-0.06, -0.3, 0]} />;
/** A day's work arrives one item at a time, and the ticks fill in as each is done. */
export const Tasks = () => <Pieces beat={7} motion="slide" pieces={TASKS} turn={[-0.06, 0.3, 0]} />;
