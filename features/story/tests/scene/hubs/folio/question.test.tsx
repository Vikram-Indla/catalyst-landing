import { Question } from "@/features/story/scene/hubs/folio/question";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.folio.scene;

it("asks, and then finds the answer, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Question words={words} />, [3, 1.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
