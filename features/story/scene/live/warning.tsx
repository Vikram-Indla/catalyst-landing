import { ExtrudeGeometry, type Group, Shape } from "three";

import { span } from "../../logic/easing";
import { solid } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct, useMade } from "../kit/use-act";
import { Slab } from "../parts/slab";

function newSign(): ExtrudeGeometry {
  const face = new Shape();
  face.moveTo(0, 0.52).lineTo(0.56, -0.42).lineTo(-0.56, -0.42).closePath();
  return new ExtrudeGeometry(face, {
    depth: 0.08,
    bevelEnabled: true,
    bevelSize: 0.14,
    bevelThickness: 0.06,
    bevelSegments: 5,
    curveSegments: 8,
  });
}

/** The warning sign: it lands with the first bad reading and leaves when the fix holds. */
export function Warning() {
  const { lead } = useSetting();
  const sign = useMade(newSign);
  const part = useAct<Group>((group, t, seconds) => {
    const k = span(t, 7.1, 7.24) * (1 - span(t, 7.6, 7.72));
    group.visible = k > 0.01;
    group.scale.setScalar(Math.max(0.001, k * (0.86 + Math.sin(seconds * 5) * 0.025)));
    group.rotation.y = (1 - k) * 2.4 * lead;
  });
  return (
    <group ref={part} position={[-lead * 1.35, 0.22, 0.5]} visible={false}>
      <mesh geometry={sign} material={solid("amber")} />
      <Slab size={[0.12, 0.42, 0.05]} tone="sign" at={[0, 0.02, 0.16]} />
      <Slab size={[0.12, 0.12, 0.05]} tone="sign" at={[0, -0.33, 0.16]} />
    </group>
  );
}
