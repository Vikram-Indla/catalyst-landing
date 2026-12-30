import { glyphs, type IconName } from "./glyphs";

/** The outline of an icon on its 16 by 16 grid, for a drawing that is not on the page itself. */
export function iconPath(name: IconName): string {
  return glyphs[name];
}
