import type { Group } from "three";

import { nth } from "@/shared/functions/list/list";

import { hubs, hubSpot, risenAt } from "../../logic/everyday";
import type { StatusTone } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useWords } from "../kit/words";
import { useAct } from "../kit/use-act";
import { Chip } from "../parts/chip";
import { Count } from "../parts/count";
import { Label } from "../parts/label";
import { Slab } from "../parts/slab";
import { Tie } from "./tie";

const tones: Readonly<Record<(typeof hubs)[number]["status"], StatusTone>> = {
  good: "good",
  planned: "idle",
  yes: "good",
  pass: "good",
  live: "good",
  fixed: "good",
  doing: "info",
  linked: "info",
};

interface HubProps {
  readonly n: number;
}

/** One hub of the daily work: its name, a figure and how it stands. */
export function Hub({ n }: HubProps) {
  const { lead, start } = useSetting();
  const words = useWords();
  const { figure, status } = nth(hubs, n);
  const { name, text } = nth(words.story.scene.hubs, n);
  const { x, y } = hubSpot(n);
  const tile = useAct<Group>((group, t) => {
    const risen = risenAt(n, t);
    group.visible = risen > 0.01;
    group.position.set(x * lead, y - (1 - risen) * 0.7, 0);
    group.rotation.x = (risen - 1) * 0.9;
    group.scale.setScalar(Math.max(0.001, 0.7 + risen * 0.3));
  });
  return (
    <>
      <Tie n={n} />
      <group ref={tile} visible={false}>
        <Slab size={[1.56, 1.5, 0.12]} round={0.14} />
        <Label
          text={name}
          size={0.11}
          weight={600}
          align={start}
          at={[-lead * 0.66, 0.52, 0.066]}
        />
        <Count
          value={(t) => figure * risenAt(n, t)}
          size={0.3}
          align={start}
          at={[-lead * 0.66, 0.16, 0.066]}
        />
        <Label
          text={text}
          size={0.078}
          ink="soft"
          align={start}
          at={[-lead * 0.66, -0.16, 0.066]}
        />
        <Chip
          states={[{ text: words.story.scene.status[status], tone: tones[status] }]}
          align={start}
          at={[-lead * 0.65, -0.48, 0.07]}
        />
      </group>
    </>
  );
}
