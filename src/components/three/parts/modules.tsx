import { tone } from "../kit";
import { type Piece, Pieces } from "./pieces";

const AMBER = 0xeed12b;
const RED = 0xf87168;

const slab = (w: number, d: number, y = -0.1): Piece[] => [
  { size: [w + 0.1, 0.14, d + 0.1], to: [0, y - 0.03, 0], mat: "frame", fixed: true },
  { size: [w, 0.16, d], to: [0, y, 0], mat: "glass", fixed: true },
];

/** A work card lying on a table: a coloured edge, a title line, a second line and an owner. */
const card = (x: number, z: number, settle: number, at: number, w = 1.2): Piece => ({
  size: [w, 0.09, 0.6],
  to: [x, 0.08, z],
  at,
  settle,
  details: [
    { size: [0.06, 0.1, 0.48], at: [-w / 2 + 0.08, 0.004, 0], mat: "blue", tinted: true },
    { size: [w * 0.55, 0.02, 0.07], at: [-w * 0.06, 0.05, -0.12], mat: "paper" },
    { size: [w * 0.36, 0.02, 0.05], at: [-w * 0.15, 0.05, 0.08], mat: "dim" },
    { size: [0.13, 0.03, 0.13], at: [w / 2 - 0.16, 0.05, 0.14], mat: "mute" },
  ],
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
      details: [{ size: [0.62, 0.04, 0.1], at: [-0.3, 0.03, -1.56], mat: c === 3 ? "green" : "mute" }],
    }),
  ),
  card(colX(0), rowZ(0), tone.blue, 0.08),
  card(colX(0), rowZ(1), tone.blue, 0.14),
  card(colX(1), rowZ(0), tone.blue, 0.2),
  card(colX(1), rowZ(1), AMBER, 0.26),
  card(colX(1), rowZ(2), tone.blue, 0.3),
  card(colX(2), rowZ(0), tone.blue, 0.36),
  card(colX(2), rowZ(1), tone.blue, 0.42),
  card(colX(3), rowZ(0), tone.green, 0.46),
  card(colX(3), rowZ(1), tone.green, 0.52),
  card(colX(3), rowZ(2), tone.green, 0.58),
];

/** One bar of a roadmap: an initiative with its length in time. */
const span = (lane: number, from: number, length: number, settle: number, at: number): Piece => ({
  size: [length, 0.12, 0.44],
  to: [-2.9 + from + length / 2, 0.08, -1.2 + lane * 0.8],
  at,
  settle,
  details: [
    { size: [length - 0.08, 0.13, 0.36], at: [0, 0, 0], mat: "blue", tinted: true },
    { size: [Math.min(0.7, length * 0.5), 0.02, 0.06], at: [-length / 2 + 0.5, 0.075, 0], mat: "paper" },
  ],
});

/** Product: a roadmap of lanes, with initiatives as bars and milestones along the top. */
const PRODUCT: readonly Piece[] = [
  ...slab(6.4, 3.8),
  ...[0, 1, 2, 3].map(
    (lane): Piece => ({ size: [6, 0.03, 0.62], to: [0, -0.01, -1.2 + lane * 0.8], mat: "lane", fixed: true }),
  ),
  ...[0, 1, 2, 3, 4].map(
    (i): Piece => ({ size: [0.02, 0.05, 3.3], to: [-2.9 + i * 1.45, 0.0, 0], mat: "dim", fixed: true }),
  ),
  span(0, 0, 2.1, tone.green, 0.08),
  span(0, 2.3, 2.4, tone.blue, 0.3),
  span(1, 0.6, 1.5, tone.green, 0.14),
  span(1, 2.3, 3.2, tone.blue, 0.38),
  span(2, 0.2, 2.9, tone.blue, 0.2),
  span(2, 3.4, 1.8, tone.sky, 0.46),
  span(3, 1.4, 2.2, AMBER, 0.26),
  span(3, 3.9, 1.6, tone.sky, 0.52),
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
  { size: [5.4, 3.8, 0.16], to: [0, 0, -0.06], mat: "glass", fixed: true },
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
        { size: [0.44, 0.04, 0.03], at: [0, -0.24, 0.06], mat: "dim" },
      ],
    };
  }),
];

/** Incident: one queue, worst first. */
const INCIDENT: readonly Piece[] = [
  { size: [4.5, 4.1, 0.12], to: [0, 0, -0.1], mat: "frame", fixed: true },
  { size: [4.4, 4, 0.16], to: [0, 0, -0.06], mat: "glass", fixed: true },
  ...[0, 1, 2, 3, 4].map(
    (i): Piece => ({
      size: [3.9, 0.6, 0.1],
      to: [0, 1.46 - i * 0.73, 0.1],
      at: 0.06 + i * 0.1,
      settle: i < 3 ? tone.green : i === 3 ? AMBER : RED,
      details: [
        { size: [0.1, 0.44, 0.04], at: [-1.8, 0, 0.06], mat: "green", tinted: true },
        { size: [0.26, 0.26, 0.04], at: [-1.48, 0, 0.06], mat: "green", tinted: true },
        { size: [1.5, 0.07, 0.03], at: [-0.42, 0.09, 0.06], mat: "paper" },
        { size: [1, 0.05, 0.03], at: [-0.67, -0.1, 0.06], mat: "dim" },
        { size: [0.7, 0.2, 0.03], at: [1.4, 0, 0.06], mat: "lane" },
      ],
    }),
  ),
];

/** Tasks: one list for the day. */
const TASKS: readonly Piece[] = [
  { size: [4.1, 4.3, 0.12], to: [0, 0, -0.1], mat: "frame", fixed: true },
  { size: [4, 4.2, 0.16], to: [0, 0, -0.06], mat: "glass", fixed: true },
  { size: [1.5, 0.12, 0.04], to: [-1, 1.72, 0.08], mat: "paper", fixed: true },
  ...[0, 1, 2, 3, 4, 5].map(
    (i): Piece => ({
      size: [3.5, 0.44, 0.08],
      to: [0, 1.16 - i * 0.56, 0.1],
      at: 0.06 + i * 0.09,
      settle: i < 4 ? tone.green : tone.blue,
      details: [
        { size: [0.24, 0.24, 0.05], at: [-1.5, 0, 0.05], mat: "green", tinted: true },
        { size: [1.9 - (i % 3) * 0.3, 0.06, 0.03], at: [-0.3 - (i % 3) * 0.15, 0, 0.05], mat: i < 4 ? "dim" : "paper" },
        { size: [0.18, 0.18, 0.04], at: [1.5, 0, 0.05], mat: "mute" },
      ],
    }),
  ),
];

/** One epic becomes work everyone can pick up: the cards are dealt from a single pile into their columns. */
export const Project = () => (
  <Pieces beat={3} motion="deal" pieces={PROJECT} turn={[0.08, -0.24, 0]} origin={[-2.25, 1.9, -1.2]} />
);
/** Ideas become a plan in time: each initiative grows along its lane, then the milestones appear. */
export const Product = () => <Pieces beat={4} motion="grow" pieces={PRODUCT} turn={[0.06, 0.2, 0]} />;
/** Nothing is assumed: every case turns over to show its result, and the failures stay visible. */
export const Test = () => <Pieces beat={6} motion="flip" pieces={TEST} turn={[-0.08, 0.3, 0]} />;
/** It starts mid-alarm: the queue is already shaking red, and clears from the top as each incident is handled. */
export const Incident = () => <Pieces beat={7} motion="calm" pieces={INCIDENT} turn={[-0.06, -0.3, 0]} />;
/** A day's work arrives one item at a time, and the ticks fill in as each is done. */
export const Tasks = () => <Pieces beat={8} motion="slide" pieces={TASKS} turn={[-0.06, 0.3, 0]} />;
