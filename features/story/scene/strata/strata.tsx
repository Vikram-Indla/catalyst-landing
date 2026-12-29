import { range } from "@/shared/functions/list/list";

import { measures } from "../../logic/measures";
import { Knot } from "./knot";
import { MeasureCard } from "./measure-card";
import { Totals } from "./totals";

/** STRATA: nine measures, one from each of its areas, first as they are found and then in their places. */
export function Strata() {
  return (
    <>
      <Knot />
      <Totals />
      {range(measures.length).map((n) => (
        <MeasureCard key={n} n={n} />
      ))}
    </>
  );
}
