import { useMemo, useRef } from "react";
import type { Group } from "three";

import { nth } from "@/shared/functions/list/list";

import type { Verdict } from "../../logic/checks";
import { verdictOf } from "../../logic/checks";
import { span } from "../../logic/easing";
import { newPlace, type Place, placeOf } from "../../logic/pieces";
import { colourOf, solid } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct, useMade } from "../kit/use-act";
import { Chip } from "../parts/chip";
import { Label } from "../parts/label";
import { Person } from "../parts/person";
import { Slab } from "../parts/slab";
import { Thread } from "./thread";

const owners = ["SA", "OK", "LM", "FN", "YH", "RB"] as const;
const verdicts: readonly Verdict[] = ["pass", "fail", "critical", "fixed"];

interface PieceProps {
  readonly n: number;
}

const newMark = () => solid("dim").clone();

function pose(card: Group, { flip }: Place, lean: number): void {
  const half = flip % 1;
  const turn = half < 0.5 ? half : half - 1;
  card.rotation.set(turn * Math.PI, -lean * 1.6, lean);
}

function useMark(n: number) {
  const mark = useMade(newMark);
  const colours = useMemo(
    () => ({
      todo: colourOf("dim"),
      doing: colourOf("blue"),
      done: colourOf("green"),
      bad: colourOf("red"),
    }),
    [],
  );
  const paint = ({ state, flip }: Place, t: number) => {
    const verdict = verdictOf(n, t, flip);
    if (verdict === "fail" || verdict === "critical") mark.color.copy(colours.bad);
    else if (state <= 1) mark.color.copy(colours.todo).lerp(colours.doing, state);
    else mark.color.copy(colours.doing).lerp(colours.done, state - 1);
  };
  return { mark, paint };
}

function Front({ n }: PieceProps) {
  const { lead, start, isNarrow, words } = useSetting();
  const name = useAct<Group>((group, t) => {
    group.position.y = 0.095 * span(t, 2.94, 3.06);
  });
  const code = useAct<Group>((group, t) => {
    group.visible = t > 3.02;
  });
  return (
    <>
      <group ref={name}>
        <Label
          text={nth(words.opening.goal.work, n)}
          size={isNarrow ? 0.118 : 0.099}
          weight={600}
          align={start}
          at={[-lead * 0.77, 0, 0.056]}
        />
      </group>
      <group ref={code}>
        <Label
          text={`PRM-${String(n + 1)}`}
          size={0.078}
          ink="soft"
          align={start}
          at={[-lead * 0.77, -0.13, 0.056]}
        />
      </group>
    </>
  );
}

/** One piece of work. It is the same card from idea to live service. */
export function Piece({ n }: PieceProps) {
  const { lead, end, words } = useSetting();
  const { status } = words.story.scene;
  const place = useRef(newPlace());
  const lean = useRef(0);
  const { mark, paint } = useMark(n);
  const card = useAct<Group>((group, t, seconds) => {
    const was = place.current.x;
    const at = placeOf(n, t, place.current);
    const idle = seconds > 0 ? Math.sin(seconds * 0.7 + n * 1.1) * 0.018 : 0;
    group.visible = at.out > 0.01;
    group.position.set(at.x * lead, at.y + idle, at.z);
    group.scale.setScalar(at.size);
    const want = Math.max(-0.12, Math.min(0.12, (was - at.x) * 1.4)) * lead;
    lean.current += (want - lean.current) * 0.12;
    pose(group, at, lean.current);
    paint(at, t);
  });
  const owner = useAct<Group>((group, t) => {
    group.visible = t > 2.98 && verdictOf(n, t, place.current.flip) === "none";
  });
  return (
    <>
      <Thread n={n} />
      <group ref={card} visible={false}>
        <Slab size={[1.92, 0.56, 0.1]} round={0.1} />
        <Slab size={[0.06, 0.34, 0.02]} material={mark} at={[-lead * 0.84, 0, 0.055]} />
        <Front n={n} />
        <group ref={owner}>
          <Person initials={nth(owners, n)} size={0.12} at={[lead * 0.76, -0.11, 0.055]} />
        </group>
        <Chip
          states={[
            { text: status.pass, tone: "good" },
            { text: status.fail, tone: "bad" },
            { text: status.critical, tone: "bad" },
            { text: status.fixed, tone: "good" },
          ]}
          now={(t) => verdicts.indexOf(verdictOf(n, t, place.current.flip))}
          size={0.072}
          align={end}
          at={[lead * 0.86, -0.115, 0.06]}
        />
      </group>
    </>
  );
}
