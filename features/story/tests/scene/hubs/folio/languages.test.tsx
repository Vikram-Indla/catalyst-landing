import { Languages } from "@/features/story/scene/hubs/folio/languages";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.folio.scene;

it("turns the page to its other language, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Languages words={words} />, [4, 5.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
