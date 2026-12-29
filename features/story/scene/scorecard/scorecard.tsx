import { range } from "@/shared/functions/list/list";

import { perspectives, snapshots } from "../../logic/scorecard";
import { Chapter } from "../parts/chapter";
import { Overall } from "./overall";
import { Perspective } from "./perspective";
import { Sector } from "./sector";
import { Snapshot } from "./snapshot";

/** Balanced Scorecard: five scores of five kinds become one ring, one score, and a history of it. */
export function Scorecard() {
  return (
    <Chapter from={6.68} to={8.84}>
      <group position={[0, -0.68, 0]}>
        <Overall />
        {range(perspectives.length).map((n) => (
          <Sector key={n} n={n} />
        ))}
      </group>
      {range(perspectives.length).map((n) => (
        <Perspective key={n} n={n} />
      ))}
      {range(snapshots.length).map((n) => (
        <Snapshot key={n} n={n} />
      ))}
    </Chapter>
  );
}
