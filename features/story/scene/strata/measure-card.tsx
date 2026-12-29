import { useMemo } from "react";
import type { Group, Mesh } from "three";

import { nth } from "@/shared/functions/list/list";

import { arc, lerp, span } from "../../logic/easing";
import {
  goalAt,
  goalShare,
  type Measure,
  measures,
  measureSpot,
  placedAt,
  type Spot,
  turnedAt,
} from "../../logic/measures";
import { flat } from "../kit/palette";
import { Ribbon, through } from "../kit/ribbon";
import { useSetting } from "../kit/setting";
import { useAct } from "../kit/use-act";
import { Chip } from "../parts/chip";
import { Label } from "../parts/label";
import { Slab } from "../parts/slab";
import { looks } from "./looks";

interface MeasureCardProps {
  readonly n: number;
}

const isKnownAt = (n: number, t: number) => placedAt(n, t) > 0.85;

interface TrendProps {
  readonly n: number;
  readonly measure: Measure;
}

function Trend({ n, measure: { trend, health } }: TrendProps) {
  const { lead } = useSetting();
  const line = useMemo(() => {
    const height = through(trend);
    return new Ribbon(40, 0.034).lay({
      x: (k) => lead * (0.12 + k * 0.74),
      y: (k) => (height(k) - 5) * 0.052,
    });
  }, [trend, lead]);
  const mesh = useAct<Mesh>((item, t) => {
    item.material = flat(isKnownAt(n, t) ? looks[health].line : "mute");
  });
  return (
    <mesh
      ref={mesh}
      geometry={line.geometry}
      material={flat("mute")}
      position={[0, -0.24, 0.056]}
    />
  );
}

function Origin({ n }: MeasureCardProps) {
  const { lead, start, words } = useSetting();
  const { file } = nth(words.story.scene.measures, n);
  const names = [file, nth(words.opening.screen.areas, n)];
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
          at={[-lead * 0.9, 0.47, 0.056]}
        />
      ))}
    </group>
  );
}

function looseSpot(n: number, t: number, isNarrow: boolean): Spot {
  const { mess } = nth(measures, n);
  const slip = t * (1 - placedAt(n, t));
  const fall = (1 - span(t, -0.5 - n * 0.02, 0.1 + n * 0.03)) * 1.2;
  return {
    x: mess.x * (isNarrow ? 0.92 : 1) + Math.sin(n * 2.4) * slip * 0.35,
    y: mess.y + fall + Math.cos(n * 1.7) * slip * 0.3,
    size: 1.06,
  };
}

function spotOf(n: number, t: number, isNarrow: boolean): Spot {
  if (n === 0 && t > 1.76) {
    const goal = goalAt(t, isNarrow);
    return { ...goal, size: goal.size / goalShare };
  }
  const k = placedAt(n, t);
  const gone = n === 0 ? 0 : span(t, 1.76 + (n % 3) * 0.03, 2 + (n % 3) * 0.03);
  const [loose, home] = [looseSpot(n, t, isNarrow), measureSpot(n, isNarrow)];
  return {
    x: lerp(loose.x, home.x, k),
    y: lerp(loose.y, home.y, k) + arc(k) * 0.25 - gone * 1.4,
    size: lerp(loose.size, home.size, k) * (1 - gone),
  };
}

function place(card: Group, n: number, { x, y, size }: Spot, loose: number): void {
  card.position.set(x, y, nth(measures, n).mess.z * loose + arc(loose) * 0.6);
  card.scale.setScalar(Math.max(0.001, size));
}

/** One of STRATA's nine measures: it slips about in the mess, then finds its place. The worst becomes the goal. */
export function MeasureCard({ n }: MeasureCardProps) {
  const { lead, start, isNarrow, words } = useSetting();
  const measure = nth(measures, n);
  const { name, value } = nth(words.story.scene.measures, n);
  const card = useAct<Group>((group, t, seconds) => {
    const spot = spotOf(n, t, isNarrow);
    const loose = 1 - placedAt(n, t);
    const turned = n === 0 ? turnedAt(t) : 0;
    group.visible = t < 2.1 && turned < 0.5 && spot.size > 0.06;
    place(group, n, { ...spot, x: spot.x * lead }, loose);
    group.position.y += seconds > 0 ? Math.sin(seconds * 0.8 + n * 1.3) * (0.02 + loose * 0.05) : 0;
    group.rotation.set(
      loose * Math.sin(n * 1.9 + t * 1.4) * 0.22 + turned * Math.PI,
      loose * Math.sin(n * 2.7 + t) * 0.3,
      loose * lead * (measure.mess.tilt + Math.sin(n + t * 1.8) * 0.1),
    );
  });
  return (
    <group ref={card}>
      <Slab size={[2.06, 1.3, 0.1]} round={0.14} />
      <Origin n={n} />
      <Label text={name} size={0.1} weight={600} align={start} at={[-lead * 0.9, 0.27, 0.056]} />
      <Label text={value} size={0.2} weight={650} align={start} at={[-lead * 0.9, -0.05, 0.056]} />
      <Chip
        states={[
          { text: words.story.scene.status.unknown, tone: "idle" },
          { text: words.story.scene.status[measure.health], tone: looks[measure.health].chip },
        ]}
        now={(t) => (isKnownAt(n, t) ? 1 : 0)}
        align={start}
        at={[-lead * 0.88, -0.42, 0.06]}
      />
      <Trend n={n} measure={measure} />
    </group>
  );
}
