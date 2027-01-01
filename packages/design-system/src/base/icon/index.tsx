import { Glyph } from "./glyph";
import { glyphs, type IconName } from "./glyphs";

interface IconProps {
  readonly name: IconName;
  readonly size?: "small" | "medium" | "large" | undefined;
  readonly isTurned?: boolean | undefined;
}

/** One of Catalyst-One's icons, in the colour of the text beside it; `isTurned` turns it with the reading direction. */
export function Icon({ name, ...look }: IconProps) {
  return <Glyph path={glyphs[name]} {...look} />;
}
