import { Idea } from "@/features/story/scene/hubs/ideas/idea";
import { messagesFor } from "@/shared/i18n/messages";

import { play, seenAt } from "../../play";

const words = messagesFor("en").hubs.ideas.scene;

it("stays from the first step to the last, with who had it", async () => {
  const seen = await seenAt(<Idea words={words} />, [0.68, 2.68, 5.68]);
  expect(Math.min(...seen)).toBeGreaterThan(0);
  const { written } = await play(<Idea words={words} />);
  expect(written()).toContain(words.by);
});
