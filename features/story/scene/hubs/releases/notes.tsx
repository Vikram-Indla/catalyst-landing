import { span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { useSetting } from "../../kit/setting";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";

type NotesProps = Pick<HubSceneProps<"releases">, "words">;

const wide = 3.1;

/** The release notes as a first draft, line by line, on top of the evening they came from. */
export function Notes({ words }: NotesProps) {
  const { lead, start } = useSetting();
  const edge = -lead * (wide / 2 - 0.2);
  return (
    <Move pose={(t) => ({ x: 1.7, y: -1.15, z: 0.6, size: span(t, 5.4, 5.54) })}>
      <Slab size={[wide, 1.72, 0.1]} round={0.16} />
      <Label
        text={words.notesTitle}
        size={0.15}
        weight={650}
        align={start}
        room={wide - 0.4}
        at={[edge, 0.6, 0.065]}
      />
      {words.notes.map((text, n) => (
        <Move
          key={text}
          pose={(t) => ({
            y: 0.2 - n * 0.38,
            z: 0.07,
            size: span(t, 5.46 + n * 0.04, 5.54 + n * 0.04),
          })}
        >
          <Plate wide={wide - 0.3} tall={0.33} title={text} mark={kinds.done} letters={0.135} />
        </Move>
      ))}
    </Move>
  );
}
