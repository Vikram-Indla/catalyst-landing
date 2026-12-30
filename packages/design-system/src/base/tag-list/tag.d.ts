import type { IconName } from "../icon/glyphs";

/** One short name with its icon. */
export interface Tag {
  readonly name: string;
  readonly href?: string;
  readonly icon: IconName;
  readonly tone: "purple" | "teal" | "green" | "blue" | "red" | "orange" | "yellow";
}
