import { Thing } from "@/features/story/scene/robot/thing";

import { seenAt } from "../play";

it.each(["page", "lens", "pencil"] as const)("draws a %s", async (kind) => {
  const [seen] = await seenAt(<Thing kind={kind} />, [0]);
  expect(seen).toBeGreaterThan(1);
});
