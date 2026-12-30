import { TimeBar } from "@/features/story/scene/hubs/releases/time-bar";

import { seenAt } from "../../play";

it("shows only once some minutes have run", async () => {
  const seen = await seenAt(
    <TimeBar tone={() => "green"} from={() => 10} long={(t) => t * 5} thick={0.1} y={0} />,
    [0, 2],
  );
  expect(seen).toEqual([0, 1]);
});
