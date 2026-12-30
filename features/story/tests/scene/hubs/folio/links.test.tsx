import { Links } from "@/features/story/scene/hubs/folio/links";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.folio.scene;

it("ties the page to its work, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Links words={words} />, [1.5, 2.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
