import {
  CapsuleGeometry,
  CylinderGeometry,
  type Group,
  SphereGeometry,
  TorusGeometry,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

import { type Mood, openAt } from "../../logic/robot";
import { story } from "../../logic/state";
import { flat, solid } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct, useMade } from "../kit/use-act";

interface HeadProps {
  readonly mood: (t: number, seconds: number) => Mood;
}

const newSkull = () => new RoundedBoxGeometry(0.92, 0.66, 0.6, 6, 0.26);
const newFace = () => new RoundedBoxGeometry(0.72, 0.44, 0.1, 5, 0.05);
const newEar = () => new CylinderGeometry(0.13, 0.13, 0.1, 28);
const newTip = () => new SphereGeometry(0.065, 20, 16);
const newStalk = () => new CylinderGeometry(0.018, 0.018, 0.16, 10);
const newEye = () => new CapsuleGeometry(0.05, 0.07, 6, 16);
const newSmile = () => new TorusGeometry(0.075, 0.022, 10, 24, Math.PI);
const sides = [-1, 1] as const;

function Eyes({ mood }: HeadProps) {
  const { lead } = useSetting();
  const [eye, smile] = [useMade(newEye), useMade(newSmile)];
  const open = useAct<Group>((group, t, seconds) => {
    const { lookX, lookY, glad } = mood(t, seconds);
    group.visible = glad < 0.5;
    group.position.set(lead * lookX * 0.09, lookY * 0.07, 0);
    group.scale.y = openAt(seconds);
  });
  const happy = useAct<Group>((group, t, seconds) => {
    group.visible = mood(t, seconds).glad >= 0.5;
  });
  return (
    <group position={[0, 0, 0.345]}>
      <group ref={open}>
        {sides.map((side) => (
          <mesh key={side} geometry={eye} material={flat("sky")} position={[side * 0.16, 0, 0]} />
        ))}
      </group>
      <group ref={happy} visible={false}>
        {sides.map((side) => (
          <mesh
            key={side}
            geometry={smile}
            material={flat("sky")}
            position={[side * 0.16, -0.03, 0]}
          />
        ))}
      </group>
    </group>
  );
}

/** The robot's head, with a dark screen for a face. It turns to what it reads, and a little to the mouse. */
export function Head({ mood }: HeadProps) {
  const { lead } = useSetting();
  const [skull, face, ear] = [useMade(newSkull), useMade(newFace), useMade(newEar)];
  const [tip, stalk] = [useMade(newTip), useMade(newStalk)];
  const head = useAct<Group>((group, t, seconds) => {
    const { lookX, lookY, glad } = mood(t, seconds);
    const [x, y] = seconds > 0 ? [story.pointerX, story.pointerY] : [0, 0];
    const k = seconds > 0 ? 0.12 : 1;
    group.rotation.y += (lead * lookX * 0.45 + x * 0.3 - group.rotation.y) * k;
    group.rotation.x += (y * 0.16 - lookY * 0.4 - group.rotation.x) * k;
    group.rotation.z = lead * glad * Math.sin(seconds * 2.2 + 0.9) * 0.09;
  });
  return (
    <group ref={head} position={[0, 0.34, 0]}>
      <mesh geometry={skull} material={solid("paper")} />
      <mesh geometry={face} material={solid("sign")} position={[0, 0, 0.28]} />
      <Eyes mood={mood} />
      {sides.map((side) => (
        <mesh
          key={side}
          geometry={ear}
          material={solid("blue")}
          position={[side * 0.48, 0, 0]}
          rotation={[0, 0, Math.PI / 2]}
        />
      ))}
      <mesh geometry={stalk} material={solid("mute")} position={[0, 0.4, 0]} />
      <mesh geometry={tip} material={solid("blue")} position={[0, 0.5, 0]} />
    </group>
  );
}
