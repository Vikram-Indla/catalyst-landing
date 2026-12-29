import { range } from "@/shared/functions/list/list";

import { cards, links } from "../../logic/strategy";
import { Knot } from "./knot";
import { Link } from "./link";
import { MapCard } from "./map-card";
import { Totals } from "./totals";

/** Strategy Management: eight loose files become one map, from the themes to what measures them. */
export function Strategy() {
  return (
    <>
      <Knot />
      <Totals />
      {range(links.length).map((n) => (
        <Link key={n} n={n} />
      ))}
      {range(cards.length).map((n) => (
        <MapCard key={n} n={n} />
      ))}
    </>
  );
}
