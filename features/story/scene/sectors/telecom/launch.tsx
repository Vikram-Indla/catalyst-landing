import { during, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { days, launchAt } from "../../../logic/sectors/telecom";
import type { HubSceneProps } from "../../hubs/hub-stage";
import { useSetting } from "../../kit/setting";
import { Chip } from "../../parts/chip";
import { Fill } from "../../parts/fill";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Slab } from "../../parts/slab";
import { Tinted } from "../../parts/tinted";

type LaunchProps = Pick<HubSceneProps<"telecom">, "words">;

const wide = 5.8;
const xOf = (day: number) => ((day - 1) / (days.month - 1) - 0.5) * wide;
const isReady = (t: number) => launchAt(t) > days.ready;
const inside = (x: number) => Math.min(1.75, Math.max(-1.75, x));

function Offer({ words }: LaunchProps) {
  return (
    <>
      <Move pose={(t) => ({ x: xOf(launchAt(t)), y: -0.45, z: 0.12, size: during(t, 3.06, 3.94) })}>
        <Tinted size={[0.07, 3.2, 0.06]} tone={(t) => (isReady(t) ? "green" : "red")} />
      </Move>
      <Move
        pose={(t) => ({
          x: inside(xOf(launchAt(t))),
          y: -0.75,
          z: 0.3,
          size: during(t, 3.06, 3.94),
        })}
      >
        <Plate
          wide={3.1}
          tall={0.8}
          deep={0.14}
          title={words.offer}
          mark={kinds.release}
          letters={0.19}
        />
        <Chip
          states={[
            { text: words.early, tone: "bad" },
            { text: words.ready, tone: "good" },
          ]}
          now={(t) => (isReady(t) ? 1 : 0)}
          size={0.15}
          at={[0, -0.65, 0.1]}
        />
      </Move>
    </>
  );
}

/** The month as one calendar: the sites that are being finished, and the launch that moves to after them. */
export function Launch({ words }: LaunchProps) {
  const { lead, start } = useSetting();
  const long = xOf(days.ready) - xOf(1);
  return (
    <>
      <Move pose={(t) => ({ y: 0, z: -0.15, size: during(t, 3.03, 3.94) })}>
        <Slab size={[6.6, 4.9, 0.12]} round={0.22} />
        <Label text={words.month} size={0.26} weight={650} align="center" at={[0, 2.05, 0.08]} />
        {[1, 10, days.ready, days.month].map((day) => (
          <Move key={day} pose={() => ({ x: xOf(day), z: 0.08 })}>
            <Slab size={[0.025, 3.1, 0.02]} tone="frame" at={[0, -0.45, 0]} />
            <Label text={String(day)} size={0.18} ink="soft" align="center" at={[0, 1.4, 0]} />
          </Move>
        ))}
        <Move pose={() => ({ x: xOf(1) + long / 2, y: 0.5, z: 0.12 })}>
          <Fill size={[long, 0.56, 0.14]} tone="sky" share={(t) => span(t, 3.1, 3.34)} />
          <Label
            text={words.sites}
            size={0.19}
            weight={600}
            ink="on-tone"
            align={start}
            at={[-lead * (long / 2 - 0.25), 0, 0.09]}
          />
        </Move>
      </Move>
      <Offer words={words} />
    </>
  );
}
