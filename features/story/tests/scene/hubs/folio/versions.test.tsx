import { Versions } from "@/features/story/scene/hubs/folio/versions";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.folio.scene;

it("keeps every version of the page, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Versions words={words} />, [3, 4.6]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
