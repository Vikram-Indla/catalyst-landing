import type { Group } from "three";

import { nth } from "@/shared/functions/list/list";

import { arc, lerp, span } from "../../logic/easing";
import {
  cards,
  cardSpot,
  goalAt,
  goalCard,
  goalShare,
  isTroubled,
  placedAt,
  singledOutAt,
  type Spot,
  turnedAt,
} from "../../logic/strategy";
import { useSetting } from "../kit/setting";
import { useWords } from "../kit/words";
import { useAct } from "../kit/use-act";
import { Chip } from "../parts/chip";
import { Label } from "../parts/label";
import { looks } from "../parts/looks";
import { Slab } from "../parts/slab";
import { Trend } from "./trend";

interface MapCardProps {
  readonly n: number;
}

const isKnownAt = (n: number, t: number) => placedAt(n, t) > 0.85;

function Origin({ n }: MapCardProps) {
  const { lead, start } = useSetting();
  const words = useWords();
  const { file } = nth(words.story.scene.cards, n);
  const names = [file, words.opening.screen.kinds[nth(cards, n).kind]];
  const both = useAct<Group>((group, t) => {
    group.children.forEach((child, index) => {
      child.visible = (index === 1) === isKnownAt(n, t);
    });
  });
  return (
    <group ref={both}>
      {names.map((text) => (
        <Label
          key={text}
          text={text}
          size={0.076}
          ink="soft"
          align={start}
          at={[-lead * 0.9, 0.42, 0.056]}
        />
      ))}
    </group>
  );
}

function looseSpot(n: number, t: number, isNarrow: boolean): Spot {
  const { mess } = nth(cards, n);
  const slip = t * (1 - placedAt(n, t));
  const fall = (1 - span(t, -0.5 - n * 0.02, 0.1 + n * 0.03)) * 1.2;
  return {
    x: mess.x * (isNarrow ? 0.92 : 1) + Math.sin(n * 2.4) * slip * 0.35,
    y: mess.y + fall + Math.cos(n * 1.7) * slip * 0.3,
    size: 1.06,
  };
}

function spotOf(n: number, t: number, isNarrow: boolean): Spot {
  if (n === goalCard && t > 1.92) {
    const goal = goalAt(t);
    return { ...goal, size: goal.size / goalShare };
  }
  const k = placedAt(n, t);
  const gone = n === goalCard ? 0 : span(t, 1.88 + (n % 3) * 0.03, 2.1 + (n % 3) * 0.03);
  const aside = isTroubled(n) ? 0 : singledOutAt(t) * 0.12;
  const [loose, home] = [looseSpot(n, t, isNarrow), cardSpot(n)];
  return {
    x: lerp(loose.x, home.x, k),
    y: lerp(loose.y, home.y, k) + arc(k) * 0.25 - gone * 1.4,
    size: lerp(loose.size, home.size, k) * (1 - gone) * (1 - aside),
  };
}

function place(card: Group, n: number, { x, y, size }: Spot, loose: number): void {
  card.position.set(x, y, nth(cards, n).mess.z * loose + arc(loose) * 0.6);
  card.scale.setScalar(Math.max(0.001, size));
}

/** One card of the map: it slips about as a loose file, then finds its place. One of them becomes the goal. */
export function MapCard({ n }: MapCardProps) {
  const { lead, start, isNarrow } = useSetting();
  const words = useWords();
  const { health, trend, mess } = nth(cards, n);
  const { name, value } = nth(words.story.scene.cards, n);
  const { status } = words.story.scene;
  const card = useAct<Group>((group, t, seconds) => {
    const spot = spotOf(n, t, isNarrow);
    const loose = 1 - placedAt(n, t);
    const turned = n === goalCard ? turnedAt(t) : 0;
    group.visible = t < 2.3 && turned < 0.5 && spot.size > 0.06;
    place(group, n, { ...spot, x: spot.x * lead }, loose);
    group.position.y += seconds > 0 ? Math.sin(seconds * 0.8 + n * 1.3) * (0.01 + loose * 0.05) : 0;
    group.rotation.set(
      loose * Math.sin(n * 1.9 + t * 1.4) * 0.22 + turned * Math.PI,
      loose * Math.sin(n * 2.7 + t) * 0.3,
      loose * lead * (mess.tilt + Math.sin(n + t * 1.8) * 0.1),
    );
  });
  return (
    <group ref={card}>
      <Slab size={[2.06, 1.2, 0.1]} round={0.14} />
      <Origin n={n} />
      <Label text={name} size={0.1} weight={600} align={start} at={[-lead * 0.9, 0.23, 0.056]} />
      <Label text={value} size={0.19} weight={650} align={start} at={[-lead * 0.9, -0.06, 0.056]} />
      <Chip
        states={[
          { text: status.unknown, tone: "idle" },
          { text: status[health], tone: looks[health].chip },
        ]}
        now={(t) => (isKnownAt(n, t) ? 1 : 0)}
        align={start}
        at={[-lead * 0.88, -0.4, 0.06]}
      />
      <Trend heights={trend} tone={(t) => (isKnownAt(n, t) ? looks[health].line : "mute")} />
    </group>
  );
}
