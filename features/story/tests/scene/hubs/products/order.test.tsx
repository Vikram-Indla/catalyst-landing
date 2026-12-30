import { Order } from "@/features/story/scene/hubs/products/order";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.products.scene;

it("puts the requests in order, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Order words={words} />, [4, 2.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
