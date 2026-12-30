import { Time } from "@/features/story/scene/hubs/incidents/time";

import { play } from "../../play";

it("writes the time of the moment", async () => {
  const { at, written } = await play(<Time value={(t) => `0:0${String(t)}`} size={0.4} />);
  await at(5);
  expect(written().at(-1)).toBe("0:05");
});
