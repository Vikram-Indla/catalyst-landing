import { along } from "../../../logic/along";
import { span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { Chip } from "../../parts/chip";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Wire } from "../../parts/wire";

interface StoryProps {
  readonly n: number;
  readonly name: string;
  readonly done: string;
}

/** One of the epic's stories, tied to it, first with its work under it and at the end finished. */
export function Story({ n, name, done }: StoryProps) {
  const x = (n - 1) * 2.25;
  const late = n * 0.05;
  return (
    <>
      <Wire
        from={[0, 1.55]}
        to={[x, 0.95]}
        drawn={(t) => span(t, 1.22 + late, 1.4 + late) * (1 - span(t, 1.96, 2.04))}
      />
      <Wire
        from={[x, -0.62]}
        to={[0, 0.2]}
        tone="green"
        thick={0.045}
        drawn={(t) => span(t, 5.3 + late, 5.45 + late)}
      />
      <Move
        pose={(t) => ({
          x,
          y: along(t, 1.8, [1.12 + late, 0.75], [4.5, -0.95]),
          size: Math.max(
            span(t, 1.12 + late, 1.4 + late) * (1 - span(t, 1.98, 2.14)),
            span(t, 5.05 + late, 5.3 + late),
          ),
        })}
      >
        <Plate wide={2.1} tall={0.62} title={name} mark={kinds.story} letters={0.145} />
        <Chip
          states={[{ text: done, tone: "good" }]}
          now={(t) => (t > 5.3 + late ? 0 : -1)}
          size={0.125}
          at={[0, -0.52, 0.05]}
        />
      </Move>
    </>
  );
}
