import { duties } from "../../../logic/sectors/banking";
import { type HubSceneProps, HubStage } from "../../hubs/hub-stage";
import { Departments } from "./departments";
import { Duty } from "./duty";
import { Letter } from "./letter";
import { OneSystem } from "./one-system";
import { Trail } from "./trail";
import { TwoPeople } from "./two-people";

/** A new rule and ninety days: the tasks it becomes, one safe change, two people who decide, and the proof. */
export function BankingScene({ words, ...frame }: HubSceneProps<"banking">) {
  return (
    <HubStage {...frame}>
      <Letter words={words} />
      <Departments words={words} />
      {duties.map(({ n }) => (
        <Duty key={n} n={n} />
      ))}
      <OneSystem words={words} />
      <TwoPeople words={words} />
      <Trail words={words} />
    </HubStage>
  );
}
