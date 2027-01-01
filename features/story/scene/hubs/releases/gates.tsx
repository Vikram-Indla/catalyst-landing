import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { Chip } from "../../parts/chip";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import { Tinted } from "../../parts/tinted";
import type { HubSceneProps } from "../hub-stage";
import { gateAt } from "./places";

type GatesProps = Pick<HubSceneProps<"releases">, "words">;

const opensAt = (n: number) => 1.18 + n * 0.14;

function Gate({ n, name, words }: GatesProps & { readonly n: number; readonly name: string }) {
  const isOpen = (t: number) => t > opensAt(n) + 0.05;
  return (
    <Move pose={(t) => ({ x: gateAt(n), size: during(t, 1.03 + n * 0.02, 1.94) })}>
      <Slab size={[0.2, 2.1, 0.24]} round={0.1} tone="frame" at={[0, -0.6, -0.4]} />
      <Move
        pose={(t) => ({ y: 0.35, z: 0.24, tilt: span(t, opensAt(n), opensAt(n) + 0.16) * 1.35 })}
      >
        <Move pose={() => ({ x: 0.72 })}>
          <Tinted
            size={[1.6, 0.17, 0.12]}
            round={0.08}
            tone={(t) => (isOpen(t) ? "green" : "amber")}
          />
        </Move>
        <Slab size={[0.34, 0.34, 0.24]} round={0.16} tone="mute" />
      </Move>
      <Label text={name} size={0.2} weight={650} align="center" at={[0, 2.42, 0.1]} />
      <Label
        text={nth(words.signers, n)}
        size={0.135}
        ink="soft"
        align="center"
        room={2.05}
        at={[0, 2.1, 0.1]}
      />
      <Chip
        states={[
          { text: words.wait, tone: "warn" },
          { text: words.yes, tone: "good" },
        ]}
        now={(t) => (isOpen(t) ? 1 : 0)}
        size={0.14}
        at={[0, -1.95, 0.1]}
      />
    </Move>
  );
}

/** The three people who must agree, each as a gate that opens with their yes. */
export function Gates({ words }: GatesProps) {
  return (
    <>
      <Move pose={(t) => ({ y: -0.72, z: -0.1, size: during(t, 1.02, 1.94) })}>
        <Slab size={[6.6, 0.06, 0.7]} tone="lane" />
      </Move>
      {words.gates.map((name, n) => (
        <Gate key={name} n={n} name={name} words={words} />
      ))}
    </>
  );
}
