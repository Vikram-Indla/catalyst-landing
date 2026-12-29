import { range } from "@/shared/functions/list/list";

import { millions, targets } from "../../logic/value";
import { Chapter } from "../parts/chapter";
import { Benefit } from "./benefit";
import { Headline } from "./headline";
import { Million } from "./million";

/** Value Management: three piles of claimed money, the part of them that was counted twice, and what is still missing. */
export function Value() {
  return (
    <Chapter from={4.62} to={6.62}>
      <Headline />
      {range(targets.length).map((n) => (
        <Benefit key={n} n={n} />
      ))}
      {millions.map((million) => (
        <Million key={million.order} million={million} />
      ))}
    </Chapter>
  );
}
