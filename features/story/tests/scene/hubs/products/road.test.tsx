import { Road } from "@/features/story/scene/hubs/products/road";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.products.scene;

it("lays the year out as a road, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Road words={words} />, [2, 3.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
