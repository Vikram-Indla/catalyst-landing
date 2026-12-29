import type { Health } from "../../logic/strategy";
import type { StatusTone, Tone } from "../kit/palette";

interface Look {
  readonly chip: StatusTone;
  readonly line: Tone;
}

/** The colours of each way something can stand. */
export const looks: Readonly<Record<Health, Look>> = {
  off: { chip: "bad", line: "red" },
  risk: { chip: "warn", line: "amber" },
  good: { chip: "good", line: "green" },
};
