import { type Group, TorusGeometry } from "three";

import { nth, range } from "@/shared/functions/list/list";

import { lerp, ramp, span } from "../../logic/easing";
import { pieceCount } from "../../logic/steps";
import { solid } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct, useMade } from "../kit/use-act";
import { Count } from "../parts/count";
import { Label } from "../parts/label";
import { Show } from "../parts/show";
import { Slab } from "../parts/slab";

const foundPage = 2;
const lines = [0.86, 0.94, 0.7, 0.9, 0.62] as const;
const newGlass = () => new TorusGeometry(0.11, 0.02, 12, 40);

interface PageProps {
  readonly n: number;
}

function Answer() {
  const { lead, words } = useSetting();
  const mark = useAct<Group>((group, t) => {
    const shown = span(t, 9.7, 9.84);
    group.visible = shown > 0.01;
    group.scale.x = Math.max(0.001, shown);
  });
  return (
    <group ref={mark} position={[-lead * 0.88, -0.93, 0]} visible={false}>
      <Slab size={[1.78, 0.36, 0.03]} round={0.06} tone="sky" at={[lead * 0.88, 0, 0.03]} />
      <Label
        text={words.story.scene.found}
        size={0.066}
        weight={600}
        ink="on-tone"
        align="center"
        at={[lead * 0.88, 0, 0.05]}
      />
    </group>
  );
}

function Page({ n }: PageProps) {
  const { lead, start, words } = useSetting();
  const isFound = n === foundPage;
  const page = useAct<Group>((group, t) => {
    const spread = span(t, 9.02 + n * 0.02, 9.24 + n * 0.02);
    const found = span(t, 9.52, 9.76);
    const [chosen, back] = isFound ? [found, 0] : [0, found];
    const side = (n - (pieceCount - 1) / 2) * 0.86 * spread;
    group.position.set(
      lead * lerp(side, 0, chosen),
      lerp(-1.35 - back * 0.3, -1.3, chosen),
      lerp(-0.45 + n * 0.13 - back * 0.25, 1, chosen),
    );
    group.rotation.y = lead * lerp(0.3 * spread, 0, chosen);
    group.scale.setScalar(1 + chosen * 0.12);
  });
  return (
    <group ref={page}>
      <Slab size={[2.1, 2.7, 0.06]} round={0.12} />
      <Label
        text={nth(words.opening.goal.work, n)}
        size={0.1}
        weight={600}
        align={start}
        at={[-lead * 0.88, 1.02, 0.036]}
      />
      <Label
        text={`PRM-${String(n + 1)}`}
        size={0.085}
        ink="soft"
        align={start}
        at={[-lead * 0.88, 0.8, 0.036]}
      />
      {lines.map((share, row) => (
        <Slab
          key={share}
          size={[1.7 * share, 0.05, 0.01]}
          tone="dim"
          at={[-lead * 0.85 * (1 - share), 0.34 - row * 0.2, 0.034]}
        />
      ))}
      {isFound ? <Answer /> : null}
    </group>
  );
}

function Search() {
  const { lead, start, words } = useSetting();
  const glass = useMade(newGlass);
  const { query } = words.story.scene;
  const typed = (t: number) => {
    const shown = Math.round(query.length * ramp(t, 9.18, 9.46));
    return shown < query.length ? `${query.slice(0, shown)}|` : query;
  };
  return (
    <group position={[0, 0.95, 0.35]}>
      <Slab size={[5.4, 0.62, 0.12]} round={0.14} />
      <mesh geometry={glass} material={solid("blue")} position={[-lead * 2.36, 0.03, 0.08]} />
      <group position={[-lead * 2.36 + 0.13, -0.1, 0.08]} rotation={[0, 0, -Math.PI / 4]}>
        <Slab size={[0.15, 0.04, 0.03]} tone="blue" />
      </group>
      <Count value={typed} size={0.14} align={start} at={[-lead * 2.1, 0, 0.066]} />
    </group>
  );
}

/** Folio: a question is typed, and the page that answers it comes forward from the others. */
export function Folio() {
  return (
    <Show from={9} to={9.88}>
      <Search />
      {range(pieceCount).map((n) => (
        <Page key={n} n={n} />
      ))}
    </Show>
  );
}
