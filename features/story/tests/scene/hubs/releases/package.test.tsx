import { Package } from "@/features/story/scene/hubs/releases/package";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.releases.scene;

it("packs the changes into one release, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Package words={words} />, [4, 0.4]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
