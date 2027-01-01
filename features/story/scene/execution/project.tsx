import type { Group } from "three";

import { nth } from "@/shared/functions/list/list";

import { arc, lerp, span } from "../../logic/easing";
import { landedAt, type Standing, standingOf } from "../../logic/projects";
import { useSetting } from "../kit/setting";
import { useWords } from "../kit/words";
import { useAct } from "../kit/use-act";
import { Chip } from "../parts/chip";
import { Label } from "../parts/label";
import { Slab } from "../parts/slab";
import { rowOf } from "./places";

const loose = [
  { x: -1.75, y: 1.05, tilt: 0.1 },
  { x: 1.6, y: 0.95, tilt: -0.13 },
  { x: -1.45, y: 0.05, tilt: -0.08 },
  { x: 1.8, y: -0.1, tilt: 0.11 },
  { x: -1.8, y: -0.95, tilt: 0.1 },
  { x: 1.4, y: -1.1, tilt: -0.07 },
] as const;

const standings: readonly Standing[] = ["claimed", "late", "waiting", "done"];

interface ProjectProps {
  readonly n: number;
}

/** One project's name and status. It drifts about with a claim of its own, then takes its row of the calendar. */
export function Project({ n }: ProjectProps) {
  const { lead, start } = useSetting();
  const words = useWords();
  const { status } = words.story.scene;
  const { x, y, tilt } = nth(loose, n);
  const plate = useAct<Group>((group, t, seconds) => {
    const landed = landedAt(n, t);
    const free = 1 - landed;
    const come = span(t, 2.2 + n * 0.03, 2.44 + n * 0.03);
    const float = Math.sin(seconds * 0.8 + n * 1.4) * 0.05 * free;
    group.position.set(
      lead * lerp(x + Math.sin(n * 2 + t * 2) * 0.12, -2.42, landed),
      lerp(y, rowOf(n), landed) + float - (1 - come) * 0.8,
      arc(landed) * 0.5 + free * (0.2 + (n % 3) * 0.15),
    );
    group.rotation.set(0, free * lead * tilt * 1.6, free * lead * tilt);
    group.scale.setScalar(Math.max(0.001, lerp(1.62, 1, landed) * come));
  });
  return (
    <group ref={plate}>
      <Slab size={[1.72, 0.54, 0.09]} round={0.1} />
      <Label
        text={nth(words.story.scene.projects, n)}
        room={1.55}
        size={0.092}
        weight={600}
        align={start}
        at={[-lead * 0.75, 0.11, 0.05]}
      />
      <Chip
        states={[
          { text: status.good, tone: "good" },
          { text: status.late, tone: "bad" },
          { text: status.wait, tone: "warn" },
          { text: words.opening.screen.states.done, tone: "info" },
        ]}
        now={(t) => standings.indexOf(standingOf(n, t))}
        size={0.066}
        align={start}
        at={[-lead * 0.75, -0.12, 0.055]}
      />
    </group>
  );
}
