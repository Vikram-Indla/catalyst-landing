import { nth } from "@/shared/functions/list/list";

import { arc, during, lerp } from "../../../logic/easing";
import { versionAt } from "../../../logic/hubs/folio";
import { Chip } from "../../parts/chip";
import { Move } from "../../parts/move";
import type { HubSceneProps } from "../hub-stage";
import { Sheet } from "./sheet";

type VersionsProps = Pick<HubSceneProps<"folio">, "words">;

const nearness = (n: number, t: number) => 1 - Math.min(1, Math.abs(n - versionAt(t)));

function Version({ n, words }: VersionsProps & { readonly n: number }) {
  const last = words.versions.length - 1;
  return (
    <Move
      pose={(t) => {
        const back = last - n;
        const lift = arc(nearness(n, t) / 2);
        return {
          x: lerp(back * 0.68 - 1.15, 0.1, lift),
          y: lerp(back * 0.2 - 0.45, -0.65, lift),
          z: lerp(-back * 0.4, 0.75, lift),
          size: during(t, 4.03 + back * 0.05, 4.96) * 0.86,
          turn: -0.16,
        };
      }}
    >
      <Sheet
        heading={words.heading}
        text={n === last ? words.callout : words.answer}
        lines={2 + n}
      />
      <Move pose={(t) => ({ x: 0.75, y: 2.05, z: 0.12, size: nearness(n, t) })}>
        <Chip
          states={[{ text: nth(words.versions, n), tone: n === last ? "good" : "info" }]}
          size={0.16}
        />
      </Move>
    </Move>
  );
}

/** Every version of the page, one behind the other: the older ones come forward and go back again. */
export function Versions({ words }: VersionsProps) {
  return words.versions.map((name, n) => <Version key={name} n={n} words={words} />);
}
