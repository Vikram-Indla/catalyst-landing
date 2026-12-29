import {
  BoxGeometry,
  BufferGeometry,
  Float32BufferAttribute,
  Sphere,
  CatmullRomCurve3,
  type Curve,
  CylinderGeometry,
  DoubleSide,
  type Material,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  SphereGeometry,
  TubeGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

/** Catalyst-One's palette: the dark theme's surfaces, and the tones its dashboards draw charts in. */
export const tone = {
  night: 0x18191a,
  glass: 0x1f1f21,
  frame: 0x3d3f43,
  tile: 0x2b2c2f,
  lane: 0x242528,
  dim: 0x4b4d51,
  mute: 0x96999e,
  paper: 0xe6e7ea,
  blue: 0x4688ec,
  sky: 0x8fb8f6,
  violet: 0xc97cf4,
  green: 0x94c748,
  amber: 0xf5cd47,
  red: 0xe2483d,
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

/** The scene's lights add to a colour: this much of it, lit, comes out as the colour itself. */
export const CHART_SHADE = 0.8;

/** A chart tone: shaded enough to read as a solid, while its face keeps the exact colour the dashboards use. */
const chart = (color: number) => {
  const material = standard(color, 0.55, 0, color, 0.1);
  material.color.multiplyScalar(CHART_SHADE);
  material.toneMapped = false;
  material.side = DoubleSide;
  return material;
};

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
  blue: chart(tone.blue),
  sky: standard(tone.sky, 0.4, 0.1, tone.sky, 0.5),
  violet: chart(tone.violet),
  green: chart(tone.green),
  amber: chart(tone.amber),
  red: chart(tone.red),
  /** The start of a colour that changes over time: a part clones it. */
  tint: chart(tone.dim),
  /** The soft fill under a line. */
  wash: new MeshBasicMaterial({ color: tone.blue, transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false, side: DoubleSide }),
  washGreen: new MeshBasicMaterial({ color: tone.green, transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false, side: DoubleSide }),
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

/** A column with softened corners. `stretch` sets its height without squashing them. */
export const column = (w: number, d: number): BufferGeometry => {
  const made = new RoundedBoxGeometry(w, 1, d, 3, Math.min(0.035, w / 4, d / 3));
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
