import { during, span } from "../../../logic/easing";
import { doneAt, dutyAt, rule } from "../../../logic/sectors/banking";
import type { HubSceneProps } from "../../hubs/hub-stage";
import { Chip } from "../../parts/chip";
import { Fill } from "../../parts/fill";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { OutOf } from "../../parts/out-of";
import { Person } from "../../parts/person";
import { Slab } from "../../parts/slab";

type DepartmentsProps = Pick<HubSceneProps<"banking">, "words">;

function Finish({ words }: DepartmentsProps) {
  return (
    <>
      <Move pose={(t) => ({ x: -2.65, y: 2.42, size: during(t, 5.04, 7) })}>
        <OutOf value={doneAt} whole={words.done} />
      </Move>
      <Move pose={(t) => ({ x: 2.1, y: 2.38, size: during(t, 5.54, 7) })}>
        <Chip states={[{ text: words.spare, tone: "good" }]} size={0.165} />
      </Move>
      <Move pose={(t) => ({ y: 1.72, size: during(t, 5.08, 7) })}>
        <Slab size={[6.6, 0.16, 0.06]} tone="frame" />
        <Fill
          size={[6.6, 0.16, 0.12]}
          tone="green"
          share={(t) => (rule.ready / rule.days) * span(t, 5.12, 5.5)}
        />
        <Label text={words.day} size={0.165} ink="soft" align="center" at={[0, -0.3, 0]} />
      </Move>
    </>
  );
}

/** The four departments with someone in each who owns their tasks, and how it all stands at the end. */
export function Departments({ words }: DepartmentsProps) {
  return (
    <>
      {words.owners.map(({ name, note }, department) => {
        const { x } = dutyAt(department, 0);
        return (
          <group key={name}>
            <Move
              pose={(t) => ({
                x,
                y: 1.95,
                z: 0.1,
                size: during(t, 1.05 + department * 0.04, 1.94),
              })}
            >
              <Person name={name} note={note} tone="blue" />
            </Move>
            <Move pose={(t) => ({ x, y: 1.02, size: during(t, 5.06, 7) })}>
              <Label text={note} size={0.17} weight={600} align="center" />
            </Move>
          </group>
        );
      })}
      <Finish words={words} />
    </>
  );
}
