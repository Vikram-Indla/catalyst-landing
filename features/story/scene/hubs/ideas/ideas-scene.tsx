import { Errand } from "../../robot/errand";
import { type HubSceneProps, HubStage } from "../hub-stage";
import { Decision } from "./decision";
import { Desk } from "./desk";
import { Idea } from "./idea";
import { Matrix } from "./matrix";
import { Votes } from "./votes";

/** One idea from the counter: found, joined by its repeats, weighed, decided, and felt in the numbers. */
export function IdeasScene({ words, ...frame }: HubSceneProps<"ideas">) {
  return (
    <HubStage {...frame}>
      <Desk words={words} />
      <Votes words={words} />
      <Matrix words={words} />
      <Decision words={words} />
      <Idea words={words} />
      <Errand hub="ideas" />
    </HubStage>
  );
}
