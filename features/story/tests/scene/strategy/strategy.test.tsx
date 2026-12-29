import { Strategy } from "@/features/story/scene/strategy/strategy";
import { messagesFor } from "@/shared/i18n/messages";

import { play } from "../play";

it("shows every card with its file and what it is", async () => {
  const { written } = await play(<Strategy />, { isRtl: true });
  const { opening, story } = messagesFor("ar");
  const names = story.scene.cards.flatMap(({ name, file }) => [name, file]);
  for (const text of [...names, ...Object.values(opening.screen.kinds)])
    expect(written()).toContain(text);
});
