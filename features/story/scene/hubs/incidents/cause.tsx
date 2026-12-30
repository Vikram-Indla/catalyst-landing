import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { moments } from "../../../logic/hubs/incidents";
import type { Tone } from "../../kit/palette";
import { Fill } from "../../parts/fill";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";

type CauseProps = Pick<HubSceneProps<"incidents">, "words">;

interface EventProps {
  readonly n: number;
  readonly time: string;
  readonly name: string;
}

const long = 6.2;
const tones: readonly Tone[] = ["mute", "amber", "red"];
const xOf = (n: number) => (nth(moments, n) - 0.5) * long;

function Event({ n, time, name }: EventProps) {
  const isUp = n !== 1;
  const isCause = n === 1;
  const from = 3.14 + n * 0.09;
  return (
    <Move pose={(t) => ({ x: xOf(n), size: span(t, from, from + 0.18) })}>
      <Slab size={[0.34, 0.34, 0.24]} round={0.16} tone={nth(tones, n)} />
      <Slab size={[0.04, 0.8, 0.03]} tone="mute" at={[0, isUp ? 0.55 : -0.55, -0.04]} />
      <Move
        pose={(t) => ({
          x: n === 0 ? 0.42 : n === 2 ? -0.42 : 0,
          y: isUp ? 1.25 : -1.35,
          z: isCause ? span(t, 3.4, 3.6) * 0.35 : 0,
          size: isCause ? 1 + span(t, 3.4, 3.6) * 0.22 : 1,
        })}
      >
        <Slab size={[isCause ? 2.7 : 2.1, 0.9, 0.12]} round={0.14} />
        <Label text={time} size={0.22} weight={650} align="center" at={[0, 0.17, 0.08]} />
        <Label text={name} size={0.155} ink="soft" align="center" at={[0, -0.18, 0.08]} />
      </Move>
    </Move>
  );
}

/** What happened that night, on one line: a setting changed nine minutes before the alarm. */
export function Cause({ words }: CauseProps) {
  const middle = (xOf(1) + xOf(2)) / 2;
  const near = xOf(2) - xOf(1);
  return (
    <Move pose={(t) => ({ y: -0.45, size: during(t, 3.04, 3.94) })}>
      <Slab size={[long, 0.1, 0.08]} tone="frame" />
      <Fill size={[long, 0.1, 0.12]} tone="sky" share={(t) => span(t, 3.08, 3.4)} />
      {words.events.map(({ time, name }, n) => (
        <Event key={time} n={n} time={time} name={name} />
      ))}
      <Move pose={(t) => ({ x: middle, z: 0.04, size: span(t, 3.4, 3.54) })}>
        <Slab size={[near, 0.14, 0.12]} tone="amber" />
        <Label text={words.minutes} size={0.17} weight={650} align="center" at={[0, 0.3, 0.08]} />
      </Move>
    </Move>
  );
}
