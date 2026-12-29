import { BufferAttribute, BufferGeometry } from "three";

import { nth, range } from "@/shared/functions/list/list";

/** A line across the scene: where it is a share `k` along, and how much of it shows. */
export interface Course {
  readonly x: (k: number) => number;
  readonly y: (k: number) => number;
  readonly from?: number;
  readonly to?: number;
}

/** A flat line that can change its shape every frame: a thread, a trend, a chart's line. */
export class Ribbon {
  readonly geometry = new BufferGeometry();
  private readonly points: BufferAttribute;
  private readonly path: Float32Array;

  constructor(
    private readonly steps: number,
    private readonly thick: number,
  ) {
    this.points = new BufferAttribute(new Float32Array((steps + 1) * 6), 3);
    this.path = new Float32Array((steps + 1) * 2);
    this.geometry.setAttribute("position", this.points);
    this.geometry.setIndex(
      range(steps).flatMap((step) => {
        const at = step * 2;
        return [at, at + 1, at + 2, at + 1, at + 3, at + 2];
      }),
    );
  }

  lay({ x, y, from = 0, to = 1 }: Course): this {
    for (let step = 0; step <= this.steps; step += 1) {
      const k = from + (step / this.steps) * (to - from);
      this.path[step * 2] = x(k);
      this.path[step * 2 + 1] = y(k);
    }
    for (let step = 0; step <= this.steps; step += 1) this.widen(step);
    this.points.needsUpdate = true;
    return this;
  }

  private widen(step: number): void {
    const before = Math.max(0, step - 1) * 2;
    const after = Math.min(this.steps, step + 1) * 2;
    const dx = nth(this.path, after) - nth(this.path, before);
    const dy = nth(this.path, after + 1) - nth(this.path, before + 1);
    const half = this.thick / 2 / (Math.hypot(dx, dy) || 1);
    const [x, y] = [nth(this.path, step * 2), nth(this.path, step * 2 + 1)];
    this.points.setXY(step * 2, x - dy * half, y + dx * half);
    this.points.setXY(step * 2 + 1, x + dy * half, y - dx * half);
  }
}

/** A smooth curve through evenly spaced heights, by the share `k` along it. */
export function through(heights: readonly number[]): (k: number) => number {
  const last = heights.length - 1;
  const at = (index: number) => nth(heights, Math.min(last, Math.max(0, index)));
  return (k) => {
    const place = Math.min(last - 1e-6, Math.max(0, k * last));
    const index = Math.floor(place);
    const f = place - index;
    const [a, b, c, d] = [at(index - 1), at(index), at(index + 1), at(index + 2)];
    return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
  };
}
