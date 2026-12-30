import { Color, DoubleSide, MeshBasicMaterial, MeshStandardMaterial } from "three";

/** The scene's colours, each a `--c1-scene-*` token of the design system. */
export const tones = [
  "board",
  "frame",
  "tile",
  "lane",
  "dim",
  "mute",
  "paper",
  "blue",
  "sky",
  "green",
  "amber",
  "red",
  "purple",
  "sign",
] as const;

/** One of the scene's colours. */
export type Tone = (typeof tones)[number];

/** The colours text takes; the last two sit on a coloured solid. */
export type Ink = "text" | "soft" | "faint" | "on-tone" | "on-blue" | "on-badge";

/** The fills of a status, the same in both themes. */
export type StatusTone = "good" | "info" | "bad" | "warn" | "idle";

const bright: readonly Tone[] = ["blue", "sky", "green", "amber", "red", "purple"];

/** Reads one of the page's `--c1-scene-*` tokens as it stands in the theme now. */
export function readToken(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(`--c1-scene-${name}`).trim();
}

/** A colour of the scene in the theme now. */
export function colourOf(name: string): Color {
  const value = readToken(name);
  return value === "" ? new Color() : new Color(value);
}

function matte(tone: Tone): MeshStandardMaterial {
  return new MeshStandardMaterial({ roughness: bright.includes(tone) ? 0.5 : 0.75, metalness: 0 });
}

const solids = new Map(tones.map((tone) => [tone, matte(tone)]));
const lines = new Map(tones.map((tone) => [tone, new MeshBasicMaterial({ side: DoubleSide })]));

function held<Item>(items: ReadonlyMap<Tone, Item>, tone: Tone): Item {
  const item = items.get(tone);
  if (item === undefined) throw new RangeError(`No material for ${tone}`);
  return item;
}

/** The shared matte material of a colour. A part that changes its colour clones the one it starts from. */
export function solid(tone: Tone): MeshStandardMaterial {
  return held(solids, tone);
}

/** The shared material of a drawn line, which takes no light. */
export function flat(tone: Tone): MeshBasicMaterial {
  return held(lines, tone);
}

/** Points every shared material at the theme now. */
export function applyPalette(): void {
  for (const tone of tones) {
    const colour = colourOf(tone);
    solid(tone).color.copy(colour);
    flat(tone).color.copy(colour);
  }
}

/** Frees the shared materials. Three makes them again if the scene comes back. */
export function disposePalette(): void {
  for (const tone of tones) {
    solid(tone).dispose();
    flat(tone).dispose();
  }
}
