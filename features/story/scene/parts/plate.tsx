import type { ReactNode } from "react";

import type { Tone } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { Badge, type Mark } from "./badge";
import { Label } from "./label";
import { Slab } from "./slab";

interface PlateProps {
  readonly wide: number;
  readonly tall?: number | undefined;
  readonly deep?: number | undefined;
  readonly title: string;
  readonly note?: string | undefined;
  readonly mark?: Mark | undefined;
  readonly letters?: number | undefined;
  readonly tone?: Tone | undefined;
  readonly children?: ReactNode | undefined;
}

/** A card of the scene: what it is called, what kind of thing it is, and a line about it. */
export function Plate({
  wide,
  tall = 0.5,
  deep = 0.1,
  title,
  note,
  mark,
  letters = 0.13,
  tone = "board",
  children,
}: PlateProps) {
  const { lead, start } = useSetting();
  const edge = -lead * (wide / 2 - letters * 1.3);
  const badge = letters * 2.1;
  const words = mark === undefined ? edge : edge + lead * (badge + letters);
  const rise = note === undefined ? 0 : letters * 0.85;
  const room = wide / 2 - lead * words - letters * 0.5;
  const front = deep / 2 + 0.012;
  return (
    <group>
      <Slab size={[wide, tall, deep]} round={0.1} tone={tone} />
      {mark === undefined ? null : (
        <Badge mark={mark} size={badge} at={[edge + (lead * badge) / 2, 0, front]} />
      )}
      <Label
        text={title}
        size={letters}
        weight={600}
        align={start}
        room={room}
        at={[words, rise, front]}
      />
      {note === undefined ? null : (
        <Label
          text={note}
          size={letters * 0.84}
          ink="soft"
          align={start}
          room={room}
          at={[words, -letters * 0.95, front]}
        />
      )}
      <group position={[0, 0, front]}>{children}</group>
    </group>
  );
}
