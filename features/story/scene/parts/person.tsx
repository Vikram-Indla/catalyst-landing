import { SphereGeometry } from "three";

import { solid, type Tone } from "../kit/palette";
import { useMade } from "../kit/use-act";
import { Label } from "./label";

interface PersonProps {
  readonly name: string;
  readonly note?: string | undefined;
  readonly tone?: Tone | undefined;
}

const newHead = () => new SphereGeometry(0.17, 28, 20);
const newBody = () => new SphereGeometry(0.31, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);

/** Someone of the team, as a small round figure with their name under it. */
export function Person({ name, note, tone = "sky" }: PersonProps) {
  const [head, body] = [useMade(newHead), useMade(newBody)];
  return (
    <group>
      <mesh geometry={head} material={solid(tone)} position={[0, 0.27, 0]} />
      <mesh geometry={body} material={solid(tone)} position={[0, -0.22, 0]} scale={[1, 1, 0.7]} />
      <Label text={name} size={0.14} weight={600} align="center" at={[0, -0.4, 0.1]} />
      {note === undefined ? null : (
        <Label text={note} size={0.115} ink="soft" align="center" at={[0, -0.6, 0.1]} />
      )}
    </group>
  );
}
