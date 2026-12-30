import { range } from "@/shared/functions/list/list";

import { Timeline } from "../timeline";

const steps = 6;

/** The time of a hub's story: six steps of one length, each a chapter, with its picture whole a little past its middle. */
export const evenTime = new Timeline(
  range(steps).map((step) => ({ at: step, module: step, rest: step + 0.68 })),
  steps,
);
