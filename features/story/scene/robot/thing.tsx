import { ConeGeometry, CylinderGeometry, TorusGeometry } from "three";

import type { Job } from "../../logic/hubs/jobs";
import { solid } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useMade } from "../kit/use-act";
import { Slab } from "../parts/slab";

const newRim = () => new TorusGeometry(0.2, 0.035, 12, 36);
const newGlass = () => new CylinderGeometry(0.19, 0.19, 0.02, 32);
const newGrip = () => new CylinderGeometry(0.035, 0.035, 0.26, 14);
const newLead = () => new CylinderGeometry(0.05, 0.05, 0.46, 6);
const newTip = () => new ConeGeometry(0.05, 0.12, 6);

function Page() {
  return (
    <group position={[0, 0.3, 0]}>
      <Slab size={[0.58, 0.72, 0.05]} round={0.08} tone="sky" />
      {[0.34, 0.42, 0.28].map((long, n) => (
        <Slab key={long} size={[long, 0.05, 0.02]} tone="paper" at={[0, 0.18 - n * 0.16, 0.04]} />
      ))}
    </group>
  );
}

function Lens() {
  const [rim, glass, grip] = [useMade(newRim), useMade(newGlass), useMade(newGrip)];
  return (
    <group rotation={[0, 0, 0.3]}>
      <mesh geometry={grip} material={solid("amber")} position={[0, 0.06, 0]} />
      <mesh geometry={rim} material={solid("amber")} position={[0, 0.38, 0]} />
      <mesh
        geometry={glass}
        material={solid("sky")}
        position={[0, 0.38, -0.02]}
        rotation={[Math.PI / 2, 0, 0]}
      />
    </group>
  );
}

function Pencil() {
  const [lead, tip] = [useMade(newLead), useMade(newTip)];
  return (
    <group rotation={[0, 0, 0.5]}>
      <mesh geometry={lead} material={solid("amber")} position={[0, 0.12, 0]} />
      <mesh
        geometry={tip}
        material={solid("sign")}
        position={[0, -0.17, 0]}
        rotation={[Math.PI, 0, 0]}
      />
    </group>
  );
}

const things = { page: Page, lens: Lens, pencil: Pencil } as const;

/** What the robot holds: a page it wrote, a lens to look with, or a pencil. */
export function Thing({ kind }: { readonly kind: NonNullable<Job["holds"]> }) {
  const Held = things[kind];
  const { lead } = useSetting();
  return (
    <group position={[lead * 0.16, 0, 0.12]}>
      <Held />
    </group>
  );
}
