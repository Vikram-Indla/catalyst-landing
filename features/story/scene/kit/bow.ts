import { Curve, TubeGeometry, Vector3 } from "three";

const parts = 72;
const around = 14;

class Bend extends Curve<Vector3> {
  constructor(
    private readonly radius: number,
    private readonly from: number,
    private readonly share: number,
    private readonly lead: number,
  ) {
    super();
  }

  override getPoint(k: number, target = new Vector3()): Vector3 {
    const angle = (this.from + this.share * k) * Math.PI * 2;
    return target.set(this.lead * Math.sin(angle), Math.cos(angle), 0).multiplyScalar(this.radius);
  }
}

interface BowShape {
  readonly radius: number;
  readonly thick: number;
  readonly from: number;
  readonly share: number;
  readonly lead: 1 | -1;
}

/** A round bar bent along a ring, from a share of the ring onwards, that can be shown up to any point of its length. `showTo`
 * returns the point where the shown part ends. */
export class Bow {
  readonly geometry: TubeGeometry;
  private readonly bend: Bend;

  constructor({ radius, thick, from, share, lead }: BowShape) {
    this.bend = new Bend(radius, from, share, lead);
    this.geometry = new TubeGeometry(this.bend, parts, thick, around);
  }

  showTo(share: number): Vector3 {
    const shown = Math.round(share * parts);
    this.geometry.setDrawRange(0, shown * around * 6);
    return this.pointAt(shown / parts);
  }

  pointAt(share: number): Vector3 {
    return this.bend.getPoint(share);
  }
}
