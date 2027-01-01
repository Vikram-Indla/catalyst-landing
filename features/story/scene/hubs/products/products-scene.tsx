import { Errand } from "../../robot/errand";
import { nth } from "@/shared/functions/list/list";

import { type HubSceneProps, HubStage } from "../hub-stage";
import { Answers } from "./answers";
import { Order } from "./order";
import { Request } from "./request";
import { Road } from "./road";

/** Nine requests: scored the same way, put in order, and placed on a road that can bend without breaking. */
export function ProductsScene({ words, ...frame }: HubSceneProps<"products">) {
  return (
    <HubStage {...frame}>
      <Answers words={words} />
      <Order words={words} />
      <Road words={words} />
      {words.requests.map((name, n) => (
        <Request key={name} n={n} name={name} by={nth(words.askedBy, n)} />
      ))}
      <Errand hub="products" />
    </HubStage>
  );
}
