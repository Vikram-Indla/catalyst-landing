import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { tasks } from "../../../logic/hubs/tasks";
import { useSetting } from "../../kit/setting";
import { Count } from "../../parts/count";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Person } from "../../parts/person";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";
import { pileAt } from "./places";

type HeapsProps = Pick<HubSceneProps<"tasks">, "words">;

const heldBy = (person: number, isAfter: boolean) =>
  tasks.filter((task) => (isAfter ? task.after : task.before).person === person).length;

interface HeapProps {
  readonly person: number;
  readonly name: string;
  readonly role: string;
}

function Heap({ person, name, role }: HeapProps) {
  const [before, after] = [heldBy(person, false), heldBy(person, true)];
  const { x } = pileAt(person, 0);
  const countAt = (t: number) => (t < 2.24 ? before : after);
  const place = x;
  const shown = (t: number) => Math.max(during(t, -1, 0.94), during(t, 2.04, 2.94));
  return (
    <>
      <Move pose={(t) => ({ x: place, y: -1.98, z: 0.2, size: shown(t) * 0.95 })}>
        <Person name={name} note={role} tone={person === 1 ? "blue" : "sky"} />
      </Move>
      <Move
        pose={(t) => ({
          x: place,
          y: pileAt(person, countAt(t)).y + 0.12,
          z: 0.2,
          size: shown(t),
        })}
      >
        <Count value={countAt} size={0.3} align="center" />
      </Move>
    </>
  );
}

/** Everyone with their pile of work, first as it was handed out and then in fair shares. */
export function Heaps({ words }: HeapsProps) {
  const { lead, start } = useSetting();
  return (
    <>
      {words.people.map((name, person) => (
        <Heap key={name} person={person} name={name} role={nth(words.roles, person)} />
      ))}
      <Move pose={(t) => ({ x: 1.35, y: 2.35, size: during(t, -1, 0.94) * (1 - span(t, 0.9, 1)) })}>
        <Slab size={[0.34, 0.2, 0.1]} round={0.08} tone="red" />
        <Label
          text={`${String(tasks.filter(({ isLate }) => isLate).length)} ${words.overdue}`}
          size={0.18}
          weight={600}
          align={start}
          at={[lead * 0.3, 0, 0]}
        />
        <Slab size={[0.34, 0.2, 0.1]} round={0.08} tone="sky" at={[0, -0.36, 0]} />
        <Label
          text={`${String(tasks.filter(({ isLate }) => !isLate).length)} ${words.todo}`}
          size={0.18}
          weight={600}
          align={start}
          at={[lead * 0.3, -0.36, 0]}
        />
      </Move>
      <Move pose={(t) => ({ size: during(t, 2.5, 2.94) })}>
        <Slab size={[6.4, 0.035, 0.04]} tone="green" at={[0, pileAt(0, 5).y - 0.2, 0.34]} />
      </Move>
    </>
  );
}
