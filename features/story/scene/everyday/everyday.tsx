import { range } from "@/shared/functions/list/list";

import { hubs } from "../../logic/everyday";
import { Hub } from "./hub";

/** The rest of Catalyst, in brief: the eight hubs of the daily work, each tied to the goal above it. */
export function Everyday() {
  return range(hubs.length).map((n) => <Hub key={n} n={n} />);
}
