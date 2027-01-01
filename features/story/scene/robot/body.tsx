import { type Mesh, SphereGeometry, TorusGeometry } from "three";

import { flat, solid } from "../kit/palette";
import { useAct, useMade } from "../kit/use-act";

const newBelly = () => new SphereGeometry(0.33, 36, 28);
const newRing = () => new TorusGeometry(0.15, 0.022, 10, 32);

/** The robot's round body, and the ring of light it floats on. */
export function Body() {
  const [belly, ring] = [useMade(newBelly), useMade(newRing)];
  const light = useAct<Mesh>((mesh, _, seconds) => {
    mesh.scale.setScalar(1 + Math.sin(seconds * 3.4) * 0.12);
  });
  return (
    <>
      <mesh
        geometry={belly}
        material={solid("paper")}
        position={[0, -0.24, 0]}
        scale={[1, 0.98, 0.84]}
      />
      <mesh
        ref={light}
        geometry={ring}
        material={flat("sky")}
        position={[0, -0.66, 0]}
        rotation={[Math.PI / 2.3, 0, 0]}
      />
    </>
  );
}
