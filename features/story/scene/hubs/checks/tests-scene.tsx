import { Errand } from "../../robot/errand";
import { type HubSceneProps, HubStage } from "../hub-stage";
import { Coverage } from "./coverage";
import { FailedCase } from "./failed-case";
import { Runs } from "./runs";
import { Wall } from "./wall";

/** A wall of checks with one that fails: what went wrong, who has it, whether it is gone, and what nobody tested. */
export function TestsScene({ words, ...frame }: HubSceneProps<"tests">) {
  return (
    <HubStage {...frame}>
      <Wall words={words} />
      <FailedCase words={words} />
      <Runs words={words} />
      <Coverage words={words} />
      <Errand hub="tests" names={words.added} />
    </HubStage>
  );
}
