import { along } from "../../../logic/along";
import { during, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { useSetting } from "../../kit/setting";
import { Badge } from "../../parts/badge";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";
import { CaseStep } from "./case-step";
import { Defect } from "./defect";

type FailedCaseProps = Pick<HubSceneProps<"tests">, "words">;

function Outcome({ n, text }: { readonly n: number; readonly text: string }) {
  return (
    <Move
      pose={(t) => ({
        x: n === 0 ? -1.55 : 1.55,
        y: -1.75,
        size: span(t, 1.46 + n * 0.08, 1.6 + n * 0.08) * (1 - span(t, 1.96, 2.1)),
      })}
    >
      <Slab size={[2.95, 0.66, 0.12]} round={0.12} />
      <Slab size={[2.55, 0.05, 0.03]} tone={n === 0 ? "green" : "red"} at={[0, -0.22, 0.07]} />
      <Label text={text} size={0.155} weight={600} align="center" at={[0, 0.05, 0.08]} />
    </Move>
  );
}

/** The check that failed, step by step, what should have happened and what did. */
export function FailedCase({ words }: FailedCaseProps) {
  const { lead, start } = useSetting();
  return (
    <>
      <Move
        pose={(t) => ({
          y: along(t, 0.85, [2.02, 1.35]),
          size: during(t, 1.04, 2.94) * along(t, 1, [2.02, 0.84]),
        })}
      >
        <Slab size={[5.5, 2.55, 0.12]} round={0.16} at={[0, 0.1, 0]} />
        <group position={[0, 1, 0.06]}>
          <Badge mark={kinds.test} size={0.38} at={[-lead * 2.3, 0, 0.03]} />
          <Label
            text={words.caseName}
            size={0.2}
            weight={650}
            align={start}
            at={[-lead * 1.95, 0, 0.03]}
          />
        </group>
        {words.steps.map((text, n) => (
          <CaseStep key={text} n={n} text={text} />
        ))}
      </Move>
      <Outcome n={0} text={words.expected} />
      <Outcome n={1} text={words.actual} />
      <Defect words={words} />
    </>
  );
}
