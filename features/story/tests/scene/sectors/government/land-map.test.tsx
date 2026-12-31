import { LandMap } from "@/features/story/scene/sectors/government/land-map";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.government.scene;

it("turns a need into a promise, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<LandMap words={words} />, [1, 2.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
