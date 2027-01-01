import { Errand } from "../../robot/errand";
import { type HubSceneProps, HubStage } from "../hub-stage";
import { Alarm } from "./alarm";
import { Cause } from "./cause";
import { Clock } from "./clock";
import { LastingFix } from "./lasting-fix";
import { Owner } from "./owner";
import { Rate } from "./rate";

/** A night when the sea cable goes dark: the alarm, the clock, one owner, the cause, the fix, and the fix that lasts. */
export function IncidentsScene({ words, ...frame }: HubSceneProps<"incidents">) {
  return (
    <HubStage {...frame}>
      <Rate words={words} />
      <Alarm words={words} />
      <Clock words={words} />
      <Owner words={words} />
      <Cause words={words} />
      <LastingFix words={words} />
      <Errand hub="incidents" names={words.signs} />
    </HubStage>
  );
}
