import { masts } from "../../../logic/sectors/telecom";
import { type HubSceneProps, HubStage } from "../../hubs/hub-stage";
import { Calls } from "./calls";
import { Coverage } from "./coverage";
import { Launch } from "./launch";
import { Mast } from "./mast";
import { Permits } from "./permits";
import { Reasons } from "./reasons";

/** A licence that asks for two hundred sites: what they wait for, how they come on air, and the proof for each. */
export function TelecomScene({ words, ...frame }: HubSceneProps<"telecom">) {
  return (
    <HubStage {...frame}>
      <Coverage words={words} />
      {masts.map((place) => (
        <Mast key={place.n} place={place} />
      ))}
      <Reasons words={words} />
      <Permits words={words} />
      <Launch words={words} />
      <Calls words={words} />
    </HubStage>
  );
}
