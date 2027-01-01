import { useSetting } from "../../kit/setting";
import { Label } from "../../parts/label";
import { Slab } from "../../parts/slab";

interface SheetProps {
  readonly heading: string;
  readonly text: string;
  readonly body: readonly string[];
  readonly letters?: number | undefined;
  readonly isTurned?: boolean | undefined;
}

/** The size of a page of the wiki in the scene. */
export const sheet = { wide: 3.1, tall: 4.1 } as const;

/** A page of the wiki: its heading, the sentence that matters, and lines of text. `isTurned` sets it for the other way of reading. */
export function Sheet({ heading, text, body, letters = 0.21, isTurned = false }: SheetProps) {
  const { lead, start, end, isRtl } = useSetting();
  const way = isTurned ? !isRtl : isRtl;
  const side = isTurned ? -lead : lead;
  const align = isTurned ? end : start;
  const edge = -side * (sheet.wide / 2 - 0.28);
  return (
    <group>
      <Slab size={[sheet.wide, sheet.tall, 0.1]} round={0.16} />
      <Label
        text={heading}
        size={letters}
        weight={650}
        isRtl={way}
        align={align}
        room={sheet.wide - 0.5}
        at={[edge, 1.58, 0.065]}
      />
      <Slab size={[2.66, 0.56, 0.04]} round={0.1} tone="sky" at={[0, 0.98, 0.06]} />
      <Label
        text={text}
        size={0.107}
        weight={600}
        ink="on-tone"
        isRtl={way}
        align={align}
        room={2.5}
        at={[edge + side * 0.12, 0.98, 0.09]}
      />
      {body.map((line, n) => (
        <Label
          key={line}
          text={line}
          size={0.125}
          ink="soft"
          isRtl={way}
          align={align}
          room={sheet.wide - 0.56}
          at={[edge, 0.44 - n * 0.3, 0.065]}
        />
      ))}
    </group>
  );
}
