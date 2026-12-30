import type { Group } from "three";

import { formatNumber } from "@catalyst/design-system";
import { nth } from "@/shared/functions/list/list";

import { arc, lerp, span } from "../../logic/easing";
import { bandOf, gatheredAt, perspectives, scoreAt } from "../../logic/scorecard";
import { useSetting } from "../kit/setting";
import { useWords } from "../kit/words";
import { useAct } from "../kit/use-act";
import { Count } from "../parts/count";
import { Label } from "../parts/label";
import { Slab } from "../parts/slab";
import { bandTones } from "./bands";

interface PerspectiveProps {
  readonly n: number;
}

const isHomeAt = (n: number, t: number) => gatheredAt(n, t) > 0.8;
const isScoredAt = (n: number, t: number) => scoreAt(n, t) >= 1;

function Marks() {
  const { lead } = useSetting();
  return bandTones.map((tone) => (
    <Slab key={tone} size={[0.05, 0.4, 0.02]} tone={tone} at={[-lead * 0.82, 0, 0.056]} />
  ));
}

function Band({ n }: PerspectiveProps) {
  const mark = useAct<Group>((group, t) => {
    group.children.forEach((child, band) => {
      child.visible = isScoredAt(n, t) && band === bandOf(scoreAt(n, t));
    });
  });
  return (
    <group ref={mark}>
      <Marks />
    </group>
  );
}

/** One perspective: a score of its own kind that floats about, then its place beside the ring and a score like the rest. */
export function Perspective({ n }: PerspectiveProps) {
  const { lead, start, end } = useSetting();
  const words = useWords();
  const { mess, place, weight } = nth(perspectives, n);
  const { name, score } = nth(words.story.scene.perspectives, n);
  const tile = useAct<Group>((group, t, seconds) => {
    const home = gatheredAt(n, t);
    const free = 1 - home;
    const come = span(t, 6.7 + n * 0.03, 6.94 + n * 0.03);
    const float = Math.sin(seconds * 0.8 + n * 1.7) * 0.06 * free;
    group.position.set(
      lead * lerp(mess.x + Math.sin(t * 2.2 + n * 2) * 0.12, place.x, home),
      lerp(mess.y, place.y, home) + float - (1 - come) * 0.7,
      arc(home) * 0.6 + free * 0.2 * (n % 3),
    );
    group.rotation.set(0, free * mess.tilt * 1.7 * lead, free * mess.tilt * lead);
    group.scale.setScalar(Math.max(0.001, lerp(1.5, 1, home) * come));
  });
  return (
    <group ref={tile}>
      <Slab size={[1.84, 0.74, 0.1]} round={0.13} />
      <Band n={n} />
      <Label text={name} size={0.11} weight={600} align={start} at={[-lead * 0.72, 0.14, 0.056]} />
      <Count
        value={(t) =>
          isHomeAt(n, t) ? `${words.story.scene.weight} ${formatNumber(weight)}%` : score
        }
        size={0.095}
        ink="soft"
        align={start}
        at={[-lead * 0.72, -0.14, 0.056]}
      />
      <Score n={n} at={lead * 0.8} align={end} />
    </group>
  );
}

interface ScoreProps extends PerspectiveProps {
  readonly at: number;
  readonly align: "left" | "right";
}

function Score({ n, at, align }: ScoreProps) {
  const figure = useAct<Group>((group, t) => {
    group.visible = isScoredAt(n, t);
  });
  return (
    <group ref={figure}>
      <Count value={(t) => scoreAt(n, t)} size={0.26} align={align} at={[at, 0, 0.056]} />
    </group>
  );
}
