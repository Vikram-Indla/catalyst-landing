import { Notes } from "@/features/story/scene/hubs/releases/notes";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.releases.scene;

it("writes the notes only once the release is live", async () => {
  const [away, shown] = await seenAt(<Notes words={words} />, [4.68, 5.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
