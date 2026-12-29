import { Sphere, Vector3 } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

/** A column that grows from its base and keeps its round corners at every height. */
export class Column {
  readonly geometry: RoundedBoxGeometry;
  private readonly rest: readonly number[];
  private height = 1;

  constructor(wide: number, deep: number) {
    this.geometry = new RoundedBoxGeometry(wide, 1, deep, 3, Math.min(0.06, wide / 4, deep / 2.2));
    this.geometry.boundingSphere = new Sphere(new Vector3(), 12);
    const position = this.geometry.getAttribute("position");
    this.rest = Array.from({ length: position.count }, (_, index) => position.getY(index));
  }

  stretchTo(height: number): void {
    if (height === this.height) return;
    this.height = height;
    const position = this.geometry.getAttribute("position");
    this.rest.forEach((y, index) => {
      const foot = y + 0.5;
      const top = y < 0 ? foot : foot - 1 + height;
      position.setY(index, height < 0.08 ? foot * height : top);
    });
    position.needsUpdate = true;
  }
}
