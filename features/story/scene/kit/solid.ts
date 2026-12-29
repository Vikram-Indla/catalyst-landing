import { BoxGeometry, type BufferGeometry, ExtrudeGeometry, Shape } from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

/** Width, height and depth, in scene units. */
export type Size = readonly [number, number, number];

const made = new Map<string, BufferGeometry>();

function cornerOf(wide: number, tall: number, asked: number): number {
  const short = Math.min(wide, tall);
  const isStrip = short < 0.14 && Math.max(wide, tall) > short * 2;
  return isStrip ? short / 2 : Math.min(short * 0.3, Math.max(asked, 0.22));
}

function roundedFace(x: number, y: number, corner: number): Shape {
  const face = new Shape();
  const quarter = Math.PI / 2;
  face.moveTo(-x + corner, -y).lineTo(x - corner, -y);
  face.absarc(x - corner, -y + corner, corner, -quarter, 0, false).lineTo(x, y - corner);
  face.absarc(x - corner, y - corner, corner, 0, quarter, false).lineTo(-x + corner, y);
  face.absarc(-x + corner, y - corner, corner, quarter, quarter * 2, false);
  face.lineTo(-x, -y + corner);
  face.absarc(-x + corner, -y + corner, corner, quarter * 2, quarter * 3, false);
  return face;
}

function slab([wide, tall, deep]: Size, round: number): BufferGeometry {
  if (Math.min(wide, tall) < 0.03) return new BoxGeometry(wide, tall, deep);
  const corner = cornerOf(wide, tall, round);
  const bevel = Math.min(deep * 0.35, corner * 0.6, 0.035);
  const depth = Math.max(0.001, deep - bevel * 2);
  const face = roundedFace(wide / 2 - bevel, tall / 2 - bevel, Math.max(0.001, corner - bevel));
  const solid = new ExtrudeGeometry(face, {
    depth,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 3,
    curveSegments: 7,
  });
  solid.translate(0, 0, -depth / 2);
  return toCreasedNormals(solid, 0.7);
}

function lying([wide, tall, deep]: Size, round: number): BufferGeometry {
  const thin = Math.min(wide, tall, deep);
  if (thin === tall && tall !== deep) return slab([wide, deep, tall], round).rotateX(Math.PI / 2);
  return slab([wide, tall, deep], round);
}

/** The scene's basic solid: a slab with round corners and a soft edge, however thin. Slabs of one size are shared. */
export function solidOf(size: Size, round = 0.05): BufferGeometry {
  const key = [...size, round].join("|");
  const known = made.get(key);
  if (known !== undefined) return known;
  const fresh = lying(size, round);
  made.set(key, fresh);
  return fresh;
}

/** Frees every shared slab. */
export function disposeSolids(): void {
  for (const geometry of made.values()) geometry.dispose();
  made.clear();
}
