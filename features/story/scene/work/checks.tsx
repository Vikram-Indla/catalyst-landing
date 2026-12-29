import { checkCount, failingAt, passedAt } from "../../logic/checks";
import { useSetting } from "../kit/setting";
import type { Size } from "../kit/solid";
import { Count } from "../parts/count";
import { Fill } from "../parts/fill";
import { Label } from "../parts/label";
import { Show } from "../parts/show";
import { Slab } from "../parts/slab";

const bar: Size = [5.6, 0.14, 0.06];
const passedShare = (t: number) => passedAt(t) / checkCount;

/** All the checks together: how many have passed, and the three that did not. */
export function Checks() {
  const { lead, start, words } = useSetting();
  return (
    <Show from={5.1} to={5.92} at={[0, -1.95, 0]}>
      <Slab size={[6.24, 1.15, 0.1]} round={0.16} />
      <Count value={passedAt} size={0.24} align={start} at={[-lead * 2.8, 0.2, 0.056]} />
      <Label
        text={`/ ${String(checkCount)} ${words.story.scene.checks}`}
        size={0.12}
        ink="soft"
        align={start}
        at={[-lead * 1.98, 0.16, 0.056]}
      />
      <group position={[0, -0.26, 0.06]}>
        <Slab size={[5.6, 0.14, 0.03]} tone="lane" />
        <Fill size={bar} tone="green" share={passedShare} />
        <Fill size={bar} tone="red" share={(t) => failingAt(t) / checkCount} from={passedShare} />
      </group>
    </Show>
  );
}
