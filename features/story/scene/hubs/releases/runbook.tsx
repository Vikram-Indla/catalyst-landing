import { nth } from "@/shared/functions/list/list";

import { along } from "../../../logic/along";
import { during, span } from "../../../logic/easing";
import { failure, isFailing, minutes, ranAt, startOf, sumOf } from "../../../logic/hubs/releases";
import type { Tone } from "../../kit/palette";
import { useSetting } from "../../kit/setting";
import { Chip } from "../../parts/chip";
import { Count } from "../../parts/count";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import { Notes } from "./notes";
import { TimeBar } from "./time-bar";
import type { HubSceneProps } from "../hub-stage";

type RunbookProps = Pick<HubSceneProps<"releases">, "words">;

const whole = sumOf(minutes.actual);

function toneOf(step: number, t: number): Tone {
  if (step === failure.step && isFailing(t)) return "red";
  return ranAt(step, t) >= nth(minutes.actual, step) - 0.01 ? "green" : "blue";
}

interface RowProps {
  readonly n: number;
  readonly name: string;
  readonly owner: string;
  readonly failed: string;
}

function Row({ n, name, owner, failed }: RowProps) {
  const { lead, start, end } = useSetting();
  const from = 3.05 + n * 0.04;
  const isBad = n === failure.step;
  return (
    <Move
      pose={(t) => ({
        y: 1.35 - n * 0.76,
        z: isBad && isFailing(t) ? 0.4 : 0,
        size: span(t, from, from + 0.18),
      })}
    >
      <Slab size={[6.5, 0.66, 0.1]} round={0.12} />
      <Label
        text={`${String(n + 1)}. ${name}`}
        size={0.15}
        weight={600}
        align={start}
        at={[-lead * 3.1, 0.13, 0.07]}
      />
      <Label text={owner} size={0.135} ink="soft" align={end} at={[lead * 3.1, 0.13, 0.07]} />
      <TimeBar
        tone={() => "dim"}
        from={() => startOf(n, minutes.planned)}
        long={() => nth(minutes.planned, n)}
        thick={0.05}
        y={-0.23}
      />
      <TimeBar
        tone={(t) => toneOf(n, t)}
        from={(t) => (t > 4.75 ? startOf(n, minutes.actual) : startOf(n, minutes.planned))}
        long={(t) => ranAt(n, t)}
        thick={0.13}
        y={-0.12}
      />
      {isBad ? (
        <Move pose={() => ({ x: 0.55, y: 0.14, z: 0.09 })}>
          <Chip
            states={[{ text: failed, tone: "bad" }]}
            now={(t) => (isFailing(t) ? 0 : -1)}
            size={0.11}
          />
        </Move>
      ) : null}
    </Move>
  );
}

/** The evening's steps with the time each was given and took: one fails, is taken back and runs again. */
export function Runbook({ words }: RunbookProps) {
  const facts = [
    { label: words.planned, value: () => sumOf(minutes.planned), x: -2.2 },
    { label: words.actual, value: (t: number) => whole * span(t, 5.06, 5.4), x: 0 },
  ];
  return (
    <Move pose={(t) => ({ y: along(t, 0.55, [5.02, -0.45]), size: during(t, 3.02, 7) })}>
      {words.runbook.map((name, n) => (
        <Row key={name} n={n} name={name} owner={nth(words.owners, n)} failed={words.failed} />
      ))}
      <Notes words={words} />
      <Move pose={(t) => ({ y: 2.62, size: span(t, 5.06, 5.24) })}>
        {facts.map(({ label, value, x }) => (
          <Move key={label} pose={() => ({ x })}>
            <Count value={value} size={0.5} align="center" />
            <Label text={label} size={0.15} ink="soft" align="center" at={[0, -0.42, 0]} />
          </Move>
        ))}
        <Move
          pose={(t, seconds) => ({
            x: 2.3,
            size: span(t, 5.34, 5.5) * (1 + Math.sin(seconds * 2.6) * 0.03),
          })}
        >
          <Chip states={[{ text: words.live, tone: "good" }]} size={0.24} />
        </Move>
      </Move>
    </Move>
  );
}
