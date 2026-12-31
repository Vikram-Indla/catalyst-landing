import { Morning } from "@/features/story/scene/sectors/government/morning";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.government.scene;

it("is ready every morning, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Morning words={words} />, [1, 5.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
