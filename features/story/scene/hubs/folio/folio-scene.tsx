import { Errand } from "../../robot/errand";
import { type HubSceneProps, HubStage } from "../hub-stage";
import { Languages } from "./languages";
import { Links } from "./links";
import { Page } from "./page";
import { Question } from "./question";
import { Versions } from "./versions";

/** A question a year later: the page that answers it, what it belongs to, how it grew, and who can read it. */
export function FolioScene({ words, ...frame }: HubSceneProps<"folio">) {
  return (
    <HubStage {...frame}>
      <Question words={words} />
      <Links words={words} />
      <Page words={words} />
      <Versions words={words} />
      <Languages words={words} />
      <Errand hub="folio" />
    </HubStage>
  );
}
