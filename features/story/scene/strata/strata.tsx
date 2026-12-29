import { range } from "@/shared/functions/list/list";

import { measures } from "../../logic/measures";
import { GoalLine } from "./goal-line";
import { Knot } from "./knot";
import { MeasureCard } from "./measure-card";
import { Totals } from "./totals";

/** STRATA: nine measures, one from each of its areas, first as nine loose files and then in their places on one page. */
export function Strata() {
  return (
    <>
      <Knot />
      <GoalLine />
      <Totals />
      {range(measures.length).map((n) => (
        <MeasureCard key={n} n={n} />
      ))}
    </>
  );
}
