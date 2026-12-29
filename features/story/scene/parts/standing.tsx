import type { Health } from "../../logic/strategy";
import { healths } from "../../logic/strategy";
import type { Align } from "../kit/ink";
import { useSetting } from "../kit/setting";
import { Chip } from "./chip";
import { looks } from "./looks";
import type { Point } from "./slab";

interface StandingProps {
  readonly now: (t: number) => Health | undefined;
  readonly at: Point;
  readonly size?: number | undefined;
  readonly align?: Align | undefined;
}

/** How something stands, as a status that changes with the story. It is away while `now` gives none. */
export function Standing({ now, at, size, align }: StandingProps) {
  const { status } = useSetting().words.story.scene;
  return (
    <Chip
      states={healths.map((health) => ({ text: status[health], tone: looks[health].chip }))}
      now={(t) => healths.findIndex((health) => health === now(t))}
      at={at}
      size={size}
      align={align}
    />
  );
}
