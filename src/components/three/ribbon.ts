import { BufferAttribute, BufferGeometry } from "three";

/** A flat line that can change its shape every frame: a thread, a trend, a chart's line. */
export class Ribbon {
  readonly geometry = new BufferGeometry();
  private readonly points: Float32Array;
  private readonly path: Float32Array;

  constructor(
    private readonly steps: number,
    private readonly thick: number,
  ) {
    this.points = new Float32Array((steps + 1) * 6);
    this.path = new Float32Array((steps + 1) * 2);
    const faces: number[] = [];
    for (let i = 0; i < steps; i++) faces.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    this.geometry.setAttribute("position", new BufferAttribute(this.points, 3));
    this.geometry.setIndex(faces);
  }

  /** Lays the line along `x(k), y(k)` for k from 0 to 1, and shows the part from `from` to `to`. */
  lay(x: (k: number) => number, y: (k: number) => number, to = 1, from = 0): this {
    const { steps, path, points } = this;
    for (let i = 0; i <= steps; i++) {
      const k = from + (i / steps) * (to - from);
      path[i * 2] = x(k);
      path[i * 2 + 1] = y(k);
    }
    for (let i = 0; i <= steps; i++) {
      const a = Math.max(0, i - 1) * 2;
      const b = Math.min(steps, i + 1) * 2;
      const dx = path[b]! - path[a]!;
      const dy = path[b + 1]! - path[a + 1]!;
      const long = Math.hypot(dx, dy) || 1;
      const nx = ((-dy / long) * this.thick) / 2;
      const ny = ((dx / long) * this.thick) / 2;
      points[i * 6] = path[i * 2]! + nx;
      points[i * 6 + 1] = path[i * 2 + 1]! + ny;
      points[i * 6 + 3] = path[i * 2]! - nx;
      points[i * 6 + 4] = path[i * 2 + 1]! - ny;
    }
    this.geometry.attributes.position!.needsUpdate = true;
    return this;
  }
}

/** A smooth curve through evenly spaced heights. */
export const through = (heights: readonly number[]) => (k: number): number => {
  const last = heights.length - 1;
  const at = Math.min(last - 1e-6, Math.max(0, k * last));
  const i = Math.floor(at);
  const f = at - i;
  const [a, b, c, d] = [heights[Math.max(0, i - 1)]!, heights[i]!, heights[i + 1]!, heights[Math.min(last, i + 2)]!];
  return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
};
