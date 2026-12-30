import { ramp, span } from "../easing";

/** The place of the page that answers the question among those the team has written. */
export const answer = 2;

/** As much of the question as has been typed. */
export function typedAt(text: string, t: number): string {
  return text.slice(0, Math.round(ramp(t, 1.04, 1.3) * text.length));
}

/** Which version lies in front: the newest, then back to the first, and the newest again. */
export function versionAt(t: number): number {
  return 3 - 3 * span(t, 4.16, 4.5) + 3 * span(t, 4.72, 4.94);
}

/** How far the page has turned to its other language, in half turns. */
export function turnedAt(t: number): number {
  return span(t, 5.2, 5.56);
}
