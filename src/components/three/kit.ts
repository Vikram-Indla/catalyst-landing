import {
  BoxGeometry,
  type BufferGeometry,
  CatmullRomCurve3,
  type Curve,
  CylinderGeometry,
  type Material,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  SphereGeometry,
  TubeGeometry,
  type Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

/** Catalyst-One's palette: the dark theme's surfaces and its blue, purple and green accents. */
export const tone = {
  night: 0x18191a,
  glass: 0x1f1f21,
  frame: 0x3d3f43,
  tile: 0x2b2c2f,
  lane: 0x242528,
  dim: 0x4b4d51,
  mute: 0x96999e,
  paper: 0xe6e7ea,
  blue: 0x357de8,
  sky: 0x8fb8f6,
  violet: 0xc97cf4,
  green: 0x4bce97,
  amber: 0xeed12b,
  red: 0xf87168,
  metal: 0xa9abaf,
} as const;

const standard = (color: number, roughness: number, metalness: number, emissive = 0, glow = 0) =>
  new MeshStandardMaterial({
    color,
    roughness,
    metalness,
    emissive,
    emissiveIntensity: glow,
  });

/** Shared materials. A part that changes a colour over time clones the one it needs. */
export const mat = {
  glass: new MeshPhysicalMaterial({
    color: tone.glass,
    roughness: 0.28,
    metalness: 0.35,
    clearcoat: 1,
    clearcoatRoughness: 0.18,
  }),
  frame: standard(tone.frame, 0.35, 0.85),
  tile: standard(tone.tile, 0.55, 0.3),
  lane: standard(tone.lane, 0.7, 0.2),
  dim: standard(tone.dim, 0.6, 0.2),
  mute: standard(tone.mute, 0.6, 0.1),
  paper: standard(tone.paper, 0.62, 0.02),
  ink: standard(0x9aa9c2, 0.7, 0),
  blue: standard(tone.blue, 0.35, 0.25, tone.blue, 0.55),
  sky: standard(tone.sky, 0.4, 0.1, tone.sky, 0.5),
  violet: standard(tone.violet, 0.35, 0.25, tone.violet, 0.3),
  green: standard(tone.green, 0.4, 0.2, tone.green, 0.28),
  amber: standard(tone.amber, 0.4, 0.2, tone.amber, 0.22),
  red: standard(tone.red, 0.4, 0.2, tone.red, 0.32),
  metal: standard(tone.metal, 0.28, 0.95),
  thread: new MeshBasicMaterial({ color: tone.sky, transparent: true, opacity: 0.45 }),
} satisfies Record<string, Material>;

const cache = new Map<string, BufferGeometry>();

const cached = <T extends BufferGeometry>(key: string, make: () => T): T => {
  const hit = cache.get(key);
  if (hit) return hit as T;
  const made = make();
  cache.set(key, made);
  return made;
};

/** A box with softened edges: the scene's basic solid. */
export const rbox = (w: number, h: number, d: number, r = 0.05): BufferGeometry =>
  cached(`r${w}|${h}|${d}|${r}`, () => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)));

/** A plain box that grows upward from its base: for bars. */
export const bar = (w: number, d: number): BufferGeometry =>
  cached(`b${w}|${d}`, () => new BoxGeometry(w, 1, d).translate(0, 0.5, 0));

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
