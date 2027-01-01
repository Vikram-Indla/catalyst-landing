import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { useSetting } from "../../kit/setting";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Person } from "../../parts/person";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";
import { fullDay, weekAt } from "./places";

type WeekProps = Pick<HubSceneProps<"tasks">, "words">;

/** One person's week as a calendar, with the line that a day should not pass. */
export function Week({ words }: WeekProps) {
  const { lead, end } = useSetting();
  return (
    <Move pose={(t) => ({ size: during(t, 1.02, 1.96) })}>
      {words.days.map((name, day) => (
        <Move key={name} pose={() => ({ ...weekAt(day, 0), z: -0.1 })}>
          <Slab size={[1.22, 3.7, 0.08]} round={0.12} tone="lane" at={[0, 1.5, 0]} />
          <Label text={name} size={0.165} weight={600} align="center" at={[0, -0.56, 0.1]} />
        </Move>
      ))}
      <Move pose={(t) => ({ y: fullDay, z: 0.32, size: span(t, 1.36, 1.54) })}>
        <Slab size={[6.5, 0.045, 0.04]} tone="red" />
        <Label
          text={words.full}
          size={0.165}
          weight={600}
          align={end}
          at={[lead * 3.15, 0.18, 0]}
        />
      </Move>
      <Move pose={() => ({ x: 0, y: 2.45, z: 0.1 })}>
        <Person name={nth(words.people, 1)} note={nth(words.roles, 1)} tone="blue" />
      </Move>
    </Move>
  );
}
