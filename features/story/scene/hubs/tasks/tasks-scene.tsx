import { Errand } from "../../robot/errand";
import { nth } from "@/shared/functions/list/list";

import { type HubSceneProps, HubStage } from "../hub-stage";
import { Heaps } from "./heaps";
import { Late } from "./late";
import { OneTask } from "./one-task";
import { Tile } from "./tile";
import { Week } from "./week";
import { tasks } from "../../../logic/hubs/tasks";

/** A week of twenty tasks: a pile nobody saw, a fair share for everyone, and a last day with nothing left to chase. */
export function TasksScene({ words, ...frame }: HubSceneProps<"tasks">) {
  return (
    <HubStage {...frame}>
      {tasks.map(({ before }, n) => (
        <Tile key={[before.person, before.row].join()} n={n} name={nth(words.names, n)} />
      ))}
      <Heaps words={words} />
      <Week words={words} />
      <OneTask words={words} />
      <Late words={words} />
      <Errand hub="tasks" />
    </HubStage>
  );
}
