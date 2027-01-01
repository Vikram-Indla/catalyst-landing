import { nth, range } from "@/shared/functions/list/list";

import { along } from "../../../logic/along";
import { during, span } from "../../../logic/easing";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Person } from "../../parts/person";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";
import { Sheet } from "./sheet";

type PageProps = Pick<HubSceneProps<"folio">, "words">;

function Table({ words }: PageProps) {
  return (
    <Move pose={(t) => ({ y: -0.78, z: 0.09, size: span(t, 3.24, 3.42) })}>
      {words.table.map((name, column) => (
        <Move key={name} pose={() => ({ x: (column - 1) * 0.88 })}>
          <Slab size={[0.82, 0.32, 0.04]} round={0.06} tone="frame" />
          <Label text={name} size={0.13} weight={600} align="center" at={[0, 0, 0.03]} />
          {range(3).map((row) => (
            <Move
              key={row}
              pose={(t) => ({
                y: -0.33 - row * 0.3,
                size: span(t, 3.32 + (row * 3 + column) * 0.02, 3.42 + (row * 3 + column) * 0.02),
              })}
            >
              <Slab size={[0.82, 0.25, 0.03]} round={0.06} tone="tile" />
              <Label
                text={nth(nth(words.rows, row), column)}
                size={0.115}
                align="center"
                room={0.74}
                at={[0, 0, 0.025]}
              />
            </Move>
          ))}
        </Move>
      ))}
    </Move>
  );
}

/** The page itself: tied to its work, and then open to two people who write on it together. */
export function Page({ words }: PageProps) {
  return (
    <>
      <Move
        pose={(t) => ({
          x: along(t, -1.75, [3.02, 0]),
          y: along(t, 0, [3.02, -0.1]),
          z: 0.12,
          size: during(t, 2.02, 3.94) * along(t, 0.98, [3.02, 1.16]),
        })}
      >
        <Sheet heading={words.heading} text={words.answer} body={words.body.slice(0, 3)} />
        <Table words={words} />
        <Move pose={(t) => ({ y: 0.98, z: 0.16, size: span(t, 3.46, 3.6) })}>
          <Slab size={[2.8, 0.6, 0.08]} round={0.1} tone="green" />
          <Label
            text={words.callout}
            size={0.13}
            weight={600}
            ink="on-tone"
            align="center"
            at={[0, 0, 0.06]}
          />
        </Move>
      </Move>
      {words.writers.map((name, n) => (
        <Move
          key={name}
          pose={(t, seconds) => ({
            x: n === 0 ? -2.65 : 2.65,
            y: (n === 0 ? 0.9 : -0.9) + Math.sin(seconds + n * 2) * 0.05,
            z: 0.3,
            size: during(t, 3.14 + n * 0.1, 3.94) * 1.15,
          })}
        >
          <Person name={name} tone={nth(["blue", "green"] as const, n)} />
        </Move>
      ))}
    </>
  );
}
