import { during, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { useSetting } from "../../kit/setting";
import { Chip } from "../../parts/chip";
import { Move } from "../../parts/move";
import { Person } from "../../parts/person";
import { Plate } from "../../parts/plate";
import { Wire } from "../../parts/wire";
import type { HubSceneProps } from "../hub-stage";

type DefectProps = Pick<HubSceneProps<"tests">, "words">;

/** The defect logged from the failed check: tied to it, with how bad it is and who has it. */
export function Defect({ words }: DefectProps) {
  const { lead, start } = useSetting();
  return (
    <>
      <Wire
        from={[0, 0.2]}
        to={[0, -0.72]}
        tone="red"
        thick={0.05}
        drawn={(t) => span(t, 2.2, 2.36) * (1 - span(t, 2.92, 3))}
      />
      <Move pose={(t) => ({ y: -1.5, z: 0.2, size: during(t, 2.3, 2.94) })}>
        <Plate
          wide={5.5}
          tall={1.6}
          title={words.defectName}
          note={words.fromTest}
          mark={kinds.bug}
          letters={0.18}
        >
          <Chip
            states={[{ text: words.high, tone: "bad" }]}
            size={0.13}
            align={start}
            at={[-lead * 1.88, -0.5, 0]}
          />
        </Plate>
        <Move pose={() => ({ x: 2.15, y: 0.14, z: 0.1 })}>
          <Person name={words.owner} tone="blue" />
        </Move>
      </Move>
    </>
  );
}
