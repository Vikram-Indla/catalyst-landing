import { along } from "../../../logic/along";
import { during, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import type { HubSceneProps } from "../../hubs/hub-stage";
import type { Tone } from "../../kit/palette";
import { Chip } from "../../parts/chip";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Slab } from "../../parts/slab";
import { Tinted } from "../../parts/tinted";
import { Wire } from "../../parts/wire";

type OneSystemProps = Pick<HubSceneProps<"banking">, "words">;

const isOne = (t: number) => t > 2.52;
const toneAt = (t: number): Tone => (isOne(t) ? "green" : "red");
const leaving = (t: number) => 1 - span(t, 2.9, 3);

function System({ words }: OneSystemProps) {
  return (
    <Move
      pose={(t, seconds) => ({
        x: 2.05 + (isOne(t) ? 0 : Math.sin(seconds * 26) * 0.02),
        y: 0.1,
        size: during(t, 2.03, 2.94),
      })}
    >
      <Move pose={(_, seconds) => ({ turn: -0.5 + Math.sin(seconds * 0.5) * 0.12 })}>
        {[0.62, 0, -0.62].map((y) => (
          <group key={y}>
            <Slab size={[1.55, 0.52, 1.1]} round={0.12} tone="blue" at={[0, y, 0]} />
            <Tinted size={[0.13, 0.13, 0.05]} at={[0.52, y, 0.57]} tone={toneAt} />
          </group>
        ))}
      </Move>
      <Label text={words.core} size={0.21} weight={650} align="center" at={[0, -1.4, 0.2]} />
      <Move pose={() => ({ y: 1.55, z: 0.2 })}>
        <Chip
          states={[
            { text: words.clash, tone: "bad" },
            { text: words.one, tone: "good" },
          ]}
          now={(t) => (isOne(t) ? 1 : 0)}
          size={0.17}
        />
      </Move>
    </Move>
  );
}

/** Three changes that would hit one system in the same week, and the one release they become. */
export function OneSystem({ words }: OneSystemProps) {
  return (
    <>
      <Move pose={(t) => ({ x: -1.6, y: 0.1, z: -0.15, size: during(t, 2.44, 2.94) })}>
        <Slab size={[3.36, 3.1, 0.14]} round={0.24} tone="green" />
      </Move>
      {words.changes.map(({ name, note }, n) => (
        <group key={name}>
          <Wire
            from={[-0.2, 0.1 + (1 - n) * 1.75]}
            to={[2.05, 0.1]}
            tone="red"
            thick={0.055}
            drawn={(t) => span(t, 2.14 + n * 0.04, 2.3 + n * 0.04) * (1 - span(t, 2.38, 2.48))}
          />
          <Move
            pose={(t) => ({
              x: -1.6,
              y: 0.1 + (1 - n) * along(t, 1.75, [2.36, 0.94]),
              size: during(t, 2.04 + n * 0.03, 2.94),
            })}
          >
            <Plate
              wide={3.1}
              tall={0.8}
              title={name}
              note={note}
              mark={kinds.change}
              letters={0.18}
            />
          </Move>
        </group>
      ))}
      <System words={words} />
      <Wire
        from={[0.1, 0.1]}
        to={[1.4, 0.1]}
        tone="green"
        thick={0.09}
        drawn={(t) => span(t, 2.5, 2.62) * leaving(t)}
      />
    </>
  );
}
