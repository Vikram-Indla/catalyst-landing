import type { Group, Mesh } from "three";

import { arc } from "../../logic/easing";
import { deckX, gateOpen, releaseShare } from "../../logic/release";
import { useSetting } from "../kit/setting";
import { useAct } from "../kit/use-act";
import { Chip } from "../parts/chip";
import { Fill } from "../parts/fill";
import { Label } from "../parts/label";
import { Show } from "../parts/show";
import { Slab } from "../parts/slab";

const pole = 2.5;
const track = 6.4;

interface GateProps {
  readonly gate: number;
  readonly name: string;
}

function Gate({ gate, name }: GateProps) {
  const { status } = useSetting().words.story.scene;
  const card = useAct<Group>((group, t) => {
    group.position.y = 0.45 + arc(gateOpen(gate, t)) * 0.12;
  });
  const barrier = useAct<Mesh>((mesh, t) => {
    const closed = 1 - gateOpen(gate, t);
    mesh.visible = closed > 0.03;
    mesh.scale.y = Math.max(0.02, closed);
    mesh.position.y = 0.2 - (pole * closed) / 2;
  });
  return (
    <>
      <Slab ref={barrier} size={[0.09, pole, 0.09]} tone="mute" />
      <group ref={card}>
        <Slab size={[1.9, 1.05, 0.12]} round={0.14} />
        <Label text={name} size={0.135} weight={600} align="center" at={[0, 0.2, 0.066]} />
        <Chip
          states={[
            { text: status.wait, tone: "idle" },
            { text: status.yes, tone: "good" },
          ]}
          now={(t) => (gateOpen(gate, t) > 0.5 ? 1 : 0)}
          size={0.1}
          at={[0, -0.2, 0.07]}
        />
      </group>
    </>
  );
}

/** Release: the six pieces, bundled, wait at three sign-offs and go live past the last. */
export function Release() {
  const { lead, words } = useSetting();
  const { scene } = words.story;
  const tag = useAct<Group>((group, t) => {
    group.position.x = lead * (deckX(t) + 0.12);
  });
  return (
    <Show from={6.04} to={6.92}>
      {scene.gates.map((name, gate) => (
        <group key={name} position={[lead * (gate - 1) * 2.16, 0, -0.35]}>
          <Gate gate={gate} name={name} />
        </group>
      ))}
      <group position={[0, -2.35, 0]}>
        <Slab size={[track, 0.12, 0.5]} tone="lane" />
        <Fill size={[track, 0.13, 0.12]} tone="green" share={releaseShare} at={[0, 0.02, 0.2]} />
      </group>
      <group ref={tag} position={[0, -2.75, 0.4]}>
        <Chip
          states={[
            { text: scene.release, tone: "info" },
            { text: scene.status.live, tone: "good" },
          ]}
          now={(t) => (t > 6.82 ? 1 : 0)}
          size={0.12}
        />
      </group>
    </Show>
  );
}
