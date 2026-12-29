import { Strata } from "@/features/story/scene/strata/strata";
import { messagesFor } from "@/shared/i18n/messages";

import { play } from "../play";

it("shows one measure from each of the nine areas", async () => {
  const { written } = await play(<Strata />, { isRtl: true });
  const { opening, story } = messagesFor("ar");
  for (const text of [...opening.screen.areas, ...story.scene.measures.map(({ name }) => name)])
    expect(written()).toContain(text);
});
