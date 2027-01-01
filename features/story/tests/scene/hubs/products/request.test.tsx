import { Request } from "@/features/story/scene/hubs/products/request";

import { seenAt } from "../../play";

it.each([
  [0, true],
  [8, false],
])("stays on the way when it has a place in the year (%s)", async (n, hasPlace) => {
  const [first, road] = await seenAt(<Request n={n} name="Pay online" by="Sales" />, [0.4, 3.68]);
  expect(first).toBeGreaterThan(0);
  expect((road ?? 0) > 0).toBe(hasPlace);
});
