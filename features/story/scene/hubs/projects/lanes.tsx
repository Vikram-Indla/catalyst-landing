import { during } from "../../../logic/easing";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";

type LanesProps = Pick<HubSceneProps<"projects">, "words">;

interface TrayProps {
  readonly x: number;
  readonly wide: number;
  readonly name: string;
  readonly from: number;
}

function Tray({ x, wide, name, from }: TrayProps) {
  return (
    <Move pose={(t) => ({ x, z: -0.05, size: during(t, from, from + 0.94) })}>
      <Slab size={[wide, 4.7, 0.08]} tone="lane" round={0.12} />
      <Label text={name} size={0.165} weight={650} align="center" at={[0, 1.98, 0.06]} />
    </Move>
  );
}

/** What the work lies on: the sprint beside the backlog, and then the board's three lanes. */
export function Lanes({ words }: LanesProps) {
  return (
    <>
      <Tray x={-1.62} wide={2.75} name={words.sprint} from={2.02} />
      <Tray x={1.62} wide={2.75} name={words.backlog} from={2.06} />
      {words.lanes.map((name, n) => (
        <Tray key={name} x={(n - 1) * 2.25} wide={2.2} name={name} from={3.02 + n * 0.03} />
      ))}
    </>
  );
}
