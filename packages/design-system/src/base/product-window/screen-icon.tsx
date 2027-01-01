import { Glyph } from "../icon/glyph";
import { screenGlyphs, type ScreenIconName } from "../icon/screen-glyphs";

interface ScreenIconProps {
  readonly name: ScreenIconName;
  readonly size?: "small" | "medium" | undefined;
}

/** An icon as the product itself shows it. */
export function ScreenIcon({ name, size }: ScreenIconProps) {
  return <Glyph path={screenGlyphs[name]} size={size} />;
}
