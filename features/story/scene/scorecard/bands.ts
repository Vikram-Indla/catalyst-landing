import type { Tone } from "../kit/palette";

/** The colour of each band a score can fall in, lowest first. */
export const bandTones = ["red", "amber", "green"] as const satisfies readonly Tone[];
