import { type HubSceneProps, HubStage } from "../../hubs/hub-stage";
import { Committee } from "./committee";
import { Handover } from "./handover";
import { Morning } from "./morning";
import { LandMap } from "./land-map";
import { Reports } from "./reports";

/** One programme of five agencies: from a report that takes three weeks to one that is there every morning. */
export function GovernmentScene({ words, ...frame }: HubSceneProps<"government">) {
  return (
    <HubStage {...frame}>
      <Reports words={words} />
      <LandMap words={words} />
      <Committee words={words} />
      <Handover words={words} />
      <Morning words={words} />
    </HubStage>
  );
}
