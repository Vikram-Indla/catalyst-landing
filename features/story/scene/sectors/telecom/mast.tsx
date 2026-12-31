import { along } from "../../../logic/along";
import { span } from "../../../logic/easing";
import { groupAt, litAt, mapAt, type MastPlace } from "../../../logic/sectors/telecom";
import type { Tone } from "../../kit/palette";
import { Move, type Pose } from "../../parts/move";
import { Slab } from "../../parts/slab";
import { Tinted } from "../../parts/tinted";

const reasons: readonly Tone[] = ["amber", "sky", "purple"];

function poseOf({ n, wait }: MastPlace, t: number): Pose {
  const map = mapAt(n);
  const isBack = span(t, 5.02, 5.16);
  if (wait === undefined) return { ...map, size: 1 - span(t, 0.92, 1.06) + isBack };
  const group = groupAt(wait);
  const row = { x: (wait.place - 3.5) * 0.82, y: -2.3 };
  const isGone = wait.group === 0 ? span(t, 2.94, 3.06) : span(t, 1.92, 2.06);
  return {
    x: along(t, map.x, [0.98, group.x], [1.98, row.x], [4.5, map.x]),
    y: along(t, map.y, [0.98, group.y], [1.98, row.y], [4.5, map.y]),
    size: 1 - isGone + isBack,
  };
}

function toneOf({ wait }: MastPlace, t: number): Tone {
  if (wait === undefined) return "green";
  const { permit, end } = litAt(wait);
  const isLit = t < 5 ? t > permit : t > end;
  return isLit ? "green" : (reasons[wait.group] ?? "amber");
}

/** One mast, which stands for five sites: on the map, among those that wait, and on air. */
export function Mast({ place }: { readonly place: MastPlace }) {
  return (
    <Move pose={(t) => poseOf(place, t)}>
      {[-1, 1].map((side) => (
        <Move key={side} pose={() => ({ x: side * 0.085, y: 0.24, tilt: side * 0.2 })}>
          <Slab size={[0.045, 0.6, 0.06]} tone="mute" />
        </Move>
      ))}
      <Slab size={[0.25, 0.04, 0.05]} tone="mute" at={[0, 0.1, 0]} />
      <Slab size={[0.15, 0.04, 0.05]} tone="mute" at={[0, 0.3, 0]} />
      <Move
        pose={(t, seconds) => ({
          y: 0.58,
          size: 1 + (toneOf(place, t) === "green" ? Math.sin(seconds * 2 + place.n) * 0.06 : 0),
        })}
      >
        <Tinted size={[0.24, 0.24, 0.2]} round={0.12} tone={(t) => toneOf(place, t)} />
      </Move>
    </Move>
  );
}
