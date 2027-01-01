import { Errand } from "../../robot/errand";
import { type HubSceneProps, HubStage } from "../hub-stage";
import { Gates } from "./gates";
import { Month } from "./month";
import { Package } from "./package";
import { Runbook } from "./runbook";

/** One evening: what goes live, who agreed, whether the day is free, and each step until it is done. */
export function ReleasesScene({ words, ...frame }: HubSceneProps<"releases">) {
  return (
    <HubStage {...frame}>
      <Package words={words} />
      <Gates words={words} />
      <Month words={words} />
      <Runbook words={words} />
      <Errand hub="releases" />
    </HubStage>
  );
}
