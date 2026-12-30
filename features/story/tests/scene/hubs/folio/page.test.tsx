import { Page } from "@/features/story/scene/hubs/folio/page";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.folio.scene;

it("opens the page the search found, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Page words={words} />, [1.5, 3.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
