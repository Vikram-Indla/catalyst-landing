import { along } from "../../../logic/along";
import { during, span } from "../../../logic/easing";
import { clock, clockText, passedAt } from "../../../logic/hubs/incidents";
import { useSetting } from "../../kit/setting";
import { Dial } from "../../parts/dial";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import { Time } from "./time";
import type { HubSceneProps } from "../hub-stage";

type ClockProps = Pick<HubSceneProps<"incidents">, "words">;

/** The two clocks that start with the alarm: how soon someone must answer, and how soon it must be fixed. */
export function Clock({ words }: ClockProps) {
  const { lead, start } = useSetting();
  const answered = (t: number) => (passedAt(t) / 15) * span(t, 1.2, 1.5);
  const fixed = (t: number) => (passedAt(t) / clock.allowed) * span(t, 1.2, 1.5);
  const keys = [
    { text: words.answer, tone: "amber", y: 0.42 },
    { text: words.fix, tone: "blue", y: -0.42 },
  ] as const;
  return (
    <>
      <Move
        pose={(t) => ({
          x: -1.5,
          y: along(t, -1.1, [1.02, -0.55]),
          size: during(t, 1.04, 1.94),
        })}
      >
        <Dial radius={1.6} thick={0.14} share={answered} tone={() => "amber"} />
        <Dial radius={1.2} thick={0.14} share={fixed} tone={() => "blue"} />
        <Time value={(t) => clockText(passedAt(t))} size={0.56} />
      </Move>
      <Move pose={(t) => ({ x: 1.95, y: -0.55, size: during(t, 1.16, 1.94) })}>
        {keys.map(({ text, tone, y }) => (
          <group key={text} position={[0, y, 0]}>
            <Slab size={[2.65, 0.66, 0.1]} round={0.14} />
            <Slab size={[0.18, 0.18, 0.1]} round={0.08} tone={tone} at={[-lead * 1.12, 0, 0.06]} />
            <Label
              text={text}
              size={0.155}
              weight={600}
              align={start}
              at={[-lead * 0.92, 0, 0.07]}
            />
          </group>
        ))}
      </Move>
    </>
  );
}
