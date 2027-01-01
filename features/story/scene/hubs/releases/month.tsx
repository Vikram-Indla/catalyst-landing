import { range } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { month } from "../../../logic/hubs/releases";
import { useSetting } from "../../kit/setting";
import { Glyph } from "../../parts/glyph";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";
import { day, dayAt } from "./places";

type MonthProps = Pick<HubSceneProps<"releases">, "words">;

const [firstFrozen, lastFrozen] = month.frozen;

function Day({ date, tonight }: { readonly date: number; readonly tonight: string }) {
  const isFrozen = date >= firstFrozen && date <= lastFrozen;
  const isTonight = date === month.tonight;
  const from = 2.06 + date * 0.008;
  return (
    <Move
      pose={(t) => ({
        ...dayAt(date),
        z: isTonight ? span(t, 2.4, 2.58) * 0.5 : 0,
        size: span(t, from, from + 0.14) * (isTonight ? 1 + span(t, 2.4, 2.58) * 0.3 : 1),
      })}
    >
      <Slab
        size={[day.wide - 0.1, day.tall - 0.1, 0.12]}
        round={0.1}
        tone={isTonight ? "green" : isFrozen ? "sky" : "board"}
      />
      <Label
        text={String(date)}
        size={0.19}
        weight={isTonight ? 700 : 500}
        ink={isTonight || isFrozen ? "on-tone" : "text"}
        align="center"
        at={[0, isTonight ? 0.09 : 0, 0.075]}
      />
      {isTonight ? (
        <Label
          text={tonight}
          size={0.125}
          weight={600}
          ink="on-tone"
          align="center"
          at={[0, -0.14, 0.075]}
        />
      ) : null}
    </Move>
  );
}

/** The month, with the frozen days at its end and tonight, which is free. */
export function Month({ words }: MonthProps) {
  const { lead } = useSetting();
  const frozen = dayAt(lastFrozen);
  return (
    <Move pose={(t) => ({ y: 0.1, size: during(t, 2.02, 2.94) })}>
      <Label text={words.month} size={0.26} weight={650} align="center" at={[0, 2.15, 0]} />
      {words.days.map((name, n) => (
        <Move key={dayAt(n + 1).x} pose={() => ({ x: dayAt(n + 1).x, y: 1.58 })}>
          <Label text={name} size={0.16} ink="soft" align="center" />
        </Move>
      ))}
      {range(month.days).map((index) => (
        <Day key={index} date={index + 1} tonight={words.tonight} />
      ))}
      <Move pose={(t) => ({ x: frozen.x + 2, y: frozen.y, size: span(t, 2.34, 2.5) })}>
        <Slab size={[2.3, 0.42, 0.1]} round={0.12} tone="sky" />
        <Move pose={() => ({ x: -0.92, z: 0.06 })}>
          <Glyph icon="status-warning" size={0.2} ink="on-tone" />
        </Move>
        <Label
          text={words.frozen}
          size={0.16}
          weight={600}
          ink="on-tone"
          align="center"
          room={1.6}
          at={[lead * 0.12, 0, 0.07]}
        />
      </Move>
    </Move>
  );
}
