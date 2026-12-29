import type { Mesh } from "three";

import { range } from "@/shared/functions/list/list";

import { eveningAt, minutesAllowed, minutesLeft, secondsAt, slowPart } from "../../logic/payments";
import { flat } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct } from "../kit/use-act";
import { useRibbon } from "../kit/use-ribbon";
import { Count } from "../parts/count";
import { Fill } from "../parts/fill";
import { Label } from "../parts/label";
import { Show } from "../parts/show";
import { Slab } from "../parts/slab";
import { Warning } from "./warning";

const wide = 5.6;
const paymentNow = (t: number) => secondsAt(eveningAt(t));

function Line() {
  const { lead } = useSetting();
  const calm = useRibbon(200, 0.05);
  const slow = useRibbon(120, 0.055);
  const x = (k: number) => lead * (k - 0.5) * 5.5;
  const y = (k: number) => secondsAt(k) * 0.155;
  const calmLine = useAct<Mesh>((_, t) => {
    calm.lay({ x, y, to: eveningAt(t) });
  });
  const slowLine = useAct<Mesh>((mesh, t) => {
    const to = Math.min(eveningAt(t), slowPart.to);
    mesh.visible = to > slowPart.from;
    if (mesh.visible) slow.lay({ x, y, from: slowPart.from, to });
  });
  return (
    <group position={[0, -1.05, 0.07]}>
      <mesh ref={calmLine} geometry={calm.geometry} material={flat("blue")} frustumCulled={false} />
      <mesh
        ref={slowLine}
        geometry={slow.geometry}
        material={flat("red")}
        position={[0, 0, 0.01]}
        frustumCulled={false}
      />
    </group>
  );
}

function Clock() {
  const { lead, start, words } = useSetting();
  return (
    <group position={[0, -2.95, 0]}>
      <Count value={minutesLeft} size={0.2} align={start} at={[-lead * 2.8, 0.26, 0.06]} />
      <Label
        text={words.story.scene.clock}
        size={0.115}
        ink="soft"
        align={start}
        at={[-lead * 2.3, 0.23, 0.06]}
      />
      <Slab size={[wide, 0.14, 0.04]} tone="lane" />
      <Fill size={[wide, 0.14, 0.08]} tone="amber" share={(t) => minutesLeft(t) / minutesAllowed} />
    </group>
  );
}

/** Incident: it opens as a warning minutes after going live, and the clock runs until the line is flat again. */
export function Incident() {
  const { lead, start, end, words } = useSetting();
  return (
    <Show from={6.98} to={7.88} at={[0, 0.05, 0]}>
      <Slab size={[6.24, 2.75, 0.1]} round={0.18} />
      <Label
        text={words.story.scene.response}
        size={0.115}
        weight={600}
        align={start}
        at={[-lead * 2.8, 1.08, 0.056]}
      />
      <Count value={paymentNow} hasTenths size={0.24} align={end} at={[lead * 2.8, 1.02, 0.056]} />
      {range(3).map((rule) => (
        <Slab
          key={rule}
          size={[wide, 0.012, 0.01]}
          tone="frame"
          at={[0, -1.05 + rule * 0.62, 0.055]}
        />
      ))}
      <Line />
      <Warning />
      <Clock />
    </Show>
  );
}
