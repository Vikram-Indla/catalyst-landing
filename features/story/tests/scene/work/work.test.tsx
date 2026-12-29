import { Work } from "@/features/story/scene/work/work";
import { messagesFor } from "@/shared/i18n/messages";

import { play } from "../play";

it("carries the six pieces, and the two ideas that wait", async () => {
  const { written } = await play(<Work />);
  const { opening, story } = messagesFor("en");
  for (const name of [...opening.goal.work, ...story.scene.waiting])
    expect(written().filter((text) => text === name).length).toBeGreaterThan(0);
});
