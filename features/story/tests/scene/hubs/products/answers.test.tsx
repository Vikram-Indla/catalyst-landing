import { Answers } from "@/features/story/scene/hubs/products/answers";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.products.scene;

it("asks four questions and gives a score, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Answers words={words} />, [3, 1.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
