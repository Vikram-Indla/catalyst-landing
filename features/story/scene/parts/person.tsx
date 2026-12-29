import { CylinderGeometry } from "three";

import { solid } from "../kit/palette";
import { useMade } from "../kit/use-act";
import { Label } from "./label";
import type { Point } from "./slab";

interface PersonProps {
  readonly initials: string;
  readonly size: number;
  readonly at: Point;
}

const newDisc = () => new CylinderGeometry(1, 1, 0.02, 32).rotateX(Math.PI / 2);

/** Someone's initials on a small disc. */
export function Person({ initials, size, at }: PersonProps) {
  const disc = useMade(newDisc);
  return (
    <group position={at}>
      <mesh geometry={disc} material={solid("frame")} scale={[size, size, 1]} />
      <Label text={initials} size={size * 0.5} weight={600} align="center" at={[0, 0, 0.018]} />
    </group>
  );
}
