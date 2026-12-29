import {
  BoxGeometry,
  BufferGeometry,
  Float32BufferAttribute,
  Sphere,
  CatmullRomCurve3,
  type Curve,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  type Material,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Shape,
  SphereGeometry,
  TubeGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

export type Theme = "light" | "dark";

/** Catalyst-One's own values for each theme, from its design tokens: surfaces, neutrals, and the tones of its charts. */
const TONES = {
  light: {
    air: 0xf3f7fd,
    board: 0xffffff,
    frame: 0xe4e6ea,
    tile: 0xf5f6f8,
    lane: 0xeef0f3,
    dim: 0xd5d8dd,
    mute: 0x7d818a,
    paper: 0xffffff,
    rule: 0x505258,
    ink: 0xb7b9be,
    blue: 0x357de8,
    sky: 0x8fb8f6,
    violet: 0x964ac0,
    green: 0x82b536,
    amber: 0xf5cd47,
    red: 0xe2483d,
  },
  dark: {
    air: 0x1b1c1e,
    board: 0x242528,
    frame: 0x3d3f43,
    tile: 0x2f3034,
    lane: 0x2b2c2f,
    dim: 0x4b4d51,
    mute: 0x96999e,
    paper: 0xe6e7ea,
    rule: 0xcecfd2,
    ink: 0x9aa9c2,
    blue: 0x4688ec,
    sky: 0x8fb8f6,
    violet: 0xc97cf4,
    green: 0x94c748,
    amber: 0xf5cd47,
    red: 0xe2483d,
  },
} as const;

export type ToneName = keyof (typeof TONES)["light"];

/** The colours text takes in each theme. The "on" ones sit on a coloured solid. */
const INKS = {
  light: { text: "#292a2e", soft: "#505258", faint: "#7d818a", good: "#4c6b1f", warn: "#9e4c00", onTone: "#18191a", onBlue: "#ffffff", onViolet: "#ffffff" },
  dark: { text: "#e6e7ea", soft: "#a9abaf", faint: "#96999e", good: "#b3df72", warn: "#fbc828", onTone: "#18191a", onBlue: "#18191a", onViolet: "#18191a" },
} as const;

export type InkName = keyof (typeof INKS)["light"];

/** The palette in use. `applyTheme` fills it before the scene is built. */
export const tone: Record<ToneName, number> = { ...TONES.light };
export const inks: Record<InkName, string> = { ...INKS.light };

const matte = (name: ToneName, roughness = 0.75) => {
  const material = new MeshStandardMaterial({ color: tone[name], roughness, metalness: 0 });
  material.name = name;
  return material;
};

/**
 * Shared materials: matte, so the light falls softly and every colour comes out as its token. A part that changes a
 * colour over time clones the one it needs.
 */
export const mat = {
  board: matte("board", 0.6),
  frame: matte("frame", 0.6),
  tile: matte("tile"),
  lane: matte("lane"),
  dim: matte("dim"),
  mute: matte("mute"),
  paper: matte("paper"),
  rule: matte("rule"),
  ink: matte("ink"),
  blue: matte("blue", 0.5),
  sky: matte("sky", 0.5),
  violet: matte("violet", 0.5),
  green: matte("green", 0.5),
  amber: matte("amber", 0.5),
  red: matte("red", 0.5),
  /** The soft fill under a line. */
  wash: new MeshBasicMaterial({ name: "blue", transparent: true, opacity: 0.16, depthWrite: false, side: DoubleSide }),
  washGreen: new MeshBasicMaterial({ name: "green", transparent: true, opacity: 0.16, depthWrite: false, side: DoubleSide }),
} satisfies Record<string, Material>;

/** Points the palette and every shared material at one theme's tokens. */
export function applyTheme(theme: Theme): void {
  Object.assign(tone, TONES[theme]);
  Object.assign(inks, INKS[theme]);
  Object.values(mat).forEach((material) => material.color.setHex(tone[material.name as ToneName]));
}

const cache = new Map<string, BufferGeometry>();

const cached = <T extends BufferGeometry>(key: string, make: () => T): T => {
  const hit = cache.get(key);
  if (hit) return hit as T;
  const made = make();
  cache.set(key, made);
  return made;
};

/** The corners a face gets: a pill for a thin strip, a generous round for a card. */
const cornerOf = (a: number, b: number, asked: number): number => {
  const short = Math.min(a, b);
  if (short < 0.14 && Math.max(a, b) > short * 2) return short / 2;
  return Math.min(short * 0.3, Math.max(asked, 0.22));
};

/**
 * The scene's basic solid: a slab with round corners and a softened edge, however thin it is. It lies along its two
 * longest sides.
 */
export const rbox = (w: number, h: number, d: number, r = 0.05): BufferGeometry =>
  cached(`r${w}|${h}|${d}|${r}`, () => {
    const thin = Math.min(w, h, d);
    if (thin === w && w !== d) return slab(d, h, w, r).rotateY(Math.PI / 2);
    if (thin === h && h !== d) return slab(w, d, h, r).rotateX(Math.PI / 2);
    return slab(w, h, d, r);
  });

const slab = (w: number, h: number, d: number, r: number): BufferGeometry => {
  if (Math.min(w, h) < 0.03) return new BoxGeometry(w, h, d);
  const round = cornerOf(w, h, r);
  const bevel = Math.min(d * 0.35, round * 0.6, 0.035);
  const x = w / 2 - bevel;
  const y = h / 2 - bevel;
  const c = Math.max(0.001, round - bevel);
  const face = new Shape();
  face.moveTo(-x + c, -y).lineTo(x - c, -y);
  face.absarc(x - c, -y + c, c, -Math.PI / 2, 0, false).lineTo(x, y - c);
  face.absarc(x - c, y - c, c, 0, Math.PI / 2, false).lineTo(-x + c, y);
  face.absarc(-x + c, y - c, c, Math.PI / 2, Math.PI, false).lineTo(-x, -y + c);
  face.absarc(-x + c, -y + c, c, Math.PI, Math.PI * 1.5, false);
  const depth = Math.max(0.001, d - bevel * 2);
  const made = new ExtrudeGeometry(face, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 7 });
  made.translate(0, 0, -depth / 2);
  return toCreasedNormals(made, 0.7);
};

/** A plain box that grows upward from its base: for bars. */
export const bar = (w: number, d: number): BufferGeometry =>
  cached(`b${w}|${d}`, () => new BoxGeometry(w, 1, d).translate(0, 0.5, 0));

/** A column with softened corners. `stretch` sets its height without squashing them. */
export const column = (w: number, d: number): BufferGeometry => {
  const made = new RoundedBoxGeometry(w, 1, d, 3, Math.min(0.06, w / 4, d / 2.2));
  made.userData.rest = Float32Array.from(made.attributes.position!.array);
  made.boundingSphere = new Sphere(new Vector3(), 12);
  return made;
};

export const stretch = (geometry: BufferGeometry, height: number): void => {
  if (geometry.userData.height === height) return;
  geometry.userData.height = height;
  const rest = geometry.userData.rest as Float32Array;
  const position = geometry.attributes.position!;
  for (let i = 0; i < position.count; i++) {
    const y = rest[i * 3 + 1]!;
    position.setY(i, height < 0.08 ? (y + 0.5) * height : y < 0 ? y + 0.5 : y - 0.5 + height);
  }
  position.needsUpdate = true;
};

/** Triangles for each step of a ring made by `ringPart`. */
const RING_STEP = 24;

/** A flat part of a ring, clockwise from `start`: a donut's slice as a solid. `sweepTo` draws a share of it. */
export const ringPart = (radius: number, width: number, depth: number, start: number, sweep: number, steps = 64): BufferGeometry => {
  const corners = [
    [radius - width / 2, depth / 2],
    [radius + width / 2, depth / 2],
    [radius + width / 2, -depth / 2],
    [radius - width / 2, -depth / 2],
  ] as const;
  const points: number[] = [];
  const at = (step: number, corner: number) => {
    const angle = start - (sweep * step) / steps;
    const [r, z] = corners[corner % 4]!;
    return [Math.cos(angle) * r, Math.sin(angle) * r, z];
  };
  for (let i = 0; i < steps; i++) {
    for (let c = 0; c < 4; c++) {
      points.push(...at(i, c), ...at(i, c + 1), ...at(i + 1, c + 1), ...at(i, c), ...at(i + 1, c + 1), ...at(i + 1, c));
    }
  }
  const made = new BufferGeometry();
  made.setAttribute("position", new Float32BufferAttribute(points, 3));
  made.computeVertexNormals();
  made.userData.steps = steps;
  return made;
};

export const sweepTo = (geometry: BufferGeometry, fraction: number): void => {
  const steps = geometry.userData.steps as number;
  geometry.setDrawRange(0, Math.round(Math.min(1, Math.max(0, fraction)) * steps) * RING_STEP);
};

export const ball = (r: number): BufferGeometry => cached(`s${r}`, () => new SphereGeometry(r, 24, 16));

export const rod = (r: number, h: number): BufferGeometry =>
  cached(`c${r}|${h}`, () => new CylinderGeometry(r, r, h, 20));

const RADIAL = 8;

/** A tube along a curve; `reveal` then draws it from its start to a fraction of its length. */
export const tubeAlong = (curve: Curve<Vector3>, radius: number, segments = 48): TubeGeometry =>
  new TubeGeometry(curve, segments, radius, RADIAL, false);

export const tubeThrough = (points: Vector3[], radius: number, segments = 64): TubeGeometry =>
  tubeAlong(new CatmullRomCurve3(points, false, "catmullrom", 0.4), radius, segments);

export const reveal = (geometry: TubeGeometry, fraction: number): void => {
  const segments = geometry.parameters.tubularSegments;
  geometry.setDrawRange(0, Math.round(Math.min(1, Math.max(0, fraction)) * segments) * RADIAL * 6);
};

/** Frees what this module made. Three re-creates them if the scene mounts again. */
export function disposeKit(): void {
  cache.forEach((geometry) => geometry.dispose());
  cache.clear();
  Object.values(mat).forEach((material) => material.dispose());
}
