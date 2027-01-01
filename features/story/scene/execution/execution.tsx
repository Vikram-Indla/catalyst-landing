import { range } from "@/shared/functions/list/list";

import { blocked, projectCount } from "../../logic/projects";
import { Chapter } from "../parts/chapter";
import { Bars } from "./bars";
import { Calendar } from "./calendar";
import { Project } from "./project";
import { Ship } from "./ship";
import { Wait } from "./wait";

/** Strategy Execution: six projects with six calendars, then one calendar that shows which of them holds the rest. */
export function Execution() {
  return (
    <Chapter from={2.2} to={4.52}>
      <Calendar />
      <Ship />
      {blocked.map((n) => (
        <Wait key={n} n={n} />
      ))}
      {range(projectCount).map((n) => (
        <group key={n}>
          <Bars n={n} />
          <Project n={n} />
        </group>
      ))}
    </Chapter>
  );
}
