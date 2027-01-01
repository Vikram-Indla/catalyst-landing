import { nth, range } from "@/shared/functions/list/list";

import { Errand } from "../../robot/errand";
import { type HubSceneProps, HubStage } from "../hub-stage";
import { Epic } from "./epic";
import { Lanes } from "./lanes";
import { Offices } from "./offices";
import { Story } from "./story";
import { Waiting } from "./waiting";
import { WorkCard } from "./work-card";

/** One big job: it opens into small work, runs through a sprint, shows where it waits, and is finished. */
export function ProjectsScene({ words, ...frame }: HubSceneProps<"projects">) {
  return (
    <HubStage {...frame}>
      <Offices words={words} />
      <Epic words={words} />
      {words.stories.map((name, n) => (
        <Story key={name} n={n} name={name} done={nth(words.results, n)} />
      ))}
      <Lanes words={words} />
      {range(words.work.length).map((n) => (
        <WorkCard key={n} n={n} words={words} />
      ))}
      <Waiting words={words} />
      <Errand hub="projects" />
    </HubStage>
  );
}
