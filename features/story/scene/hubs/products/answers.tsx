import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { answers, scores } from "../../../logic/hubs/products";
import { useSetting } from "../../kit/setting";
import { Count } from "../../parts/count";
import { Dial } from "../../parts/dial";
import { Fill } from "../../parts/fill";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";

type AnswersProps = Pick<HubSceneProps<"products">, "words">;

const long = 3;

function Answer({
  n,
  question,
  reason,
}: {
  readonly n: number;
  readonly question: string;
  readonly reason: string;
}) {
  const { lead, start } = useSetting();
  const risen = (t: number) => span(t, 1.24 + n * 0.07, 1.46 + n * 0.07);
  return (
    <group position={[-lead * 1.6, 1 - n * 0.88, 0]}>
      <Label
        text={question}
        size={0.16}
        align={start}
        weight={600}
        at={[-lead * (long / 2), 0.25, 0]}
      />
      <Label
        text={reason}
        size={0.13}
        ink="soft"
        align={start}
        at={[-lead * (long / 2), -0.26, 0]}
      />
      <Slab size={[long, 0.16, 0.06]} tone="frame" />
      <Fill
        size={[long, 0.16, 0.14]}
        tone="blue"
        at={[0, 0, 0.02]}
        share={(t) => (nth(answers, n) / 100) * risen(t)}
      />
    </group>
  );
}

const scoreAt = (t: number) => nth(scores, 0) * span(t, 1.3, 1.62);

/** The four questions every request gets, and the one score they add up to. */
export function Answers({ words }: AnswersProps) {
  return (
    <>
      <Tallies words={words} />
      <Move pose={(t) => ({ y: -0.35, size: during(t, 1.1, 1.94) })}>
        {words.questions.map((question, n) => (
          <Answer key={question} n={n} question={question} reason={nth(words.reasons, n)} />
        ))}
        <Move pose={() => ({ x: 1.95, y: -0.3 })}>
          <Dial
            radius={1}
            thick={0.13}
            share={(t) => scoreAt(t) / 100}
            tone={(t) => (scoreAt(t) > 70 ? "green" : "amber")}
          />
          <Count value={scoreAt} size={0.56} align="center" at={[0, 0.06, 0]} />
          <Label text={words.score} size={0.16} ink="soft" align="center" at={[0, -0.4, 0]} />
        </Move>
      </Move>
    </>
  );
}

function Tallies({ words }: AnswersProps) {
  const { lead, start } = useSetting();
  const facts = [
    { value: 9, label: words.asked, x: -2.6 },
    { value: 4, label: words.room, x: 0.35 },
  ];
  return (
    <Move pose={(t) => ({ y: 2.25, size: during(t, -1, 0.92) })}>
      {facts.map(({ value, label, x }) => (
        <group key={label} position={[lead * x, 0, 0]}>
          <Label text={String(value)} size={0.56} weight={650} align="center" />
          <Label text={label} size={0.17} ink="soft" align={start} at={[lead * 0.36, -0.03, 0]} />
        </group>
      ))}
    </Move>
  );
}
