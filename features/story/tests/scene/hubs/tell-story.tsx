import type { ComponentType } from "react";
import { vi } from "vitest";

import { evenTime } from "@/features/story/logic/hubs/even-time";
import type { HubSceneProps, Tale } from "@/features/story/scene/hubs/hub-stage";
import type { Locale } from "@/shared/i18n/locale";
import { messagesFor } from "@/shared/i18n/messages";

import { play, shownIn } from "../play";

/** Plays the whole story of a hub or a sector in one language, and says how much can be seen when each step is at rest. */
export async function tellStory<Slug extends Tale>(
  Told: ComponentType<HubSceneProps<Slug>>,
  tale: Slug,
  locale: Locale,
) {
  const isRtl = locale === "ar";
  const { hubs, sectors } = messagesFor(locale);
  const words: HubSceneProps<Slug>["words"] = { ...hubs, ...sectors }[tale].scene;
  const { root, at } = await play(
    <Told
      theme="light"
      isLive
      isStill={false}
      isRtl={isRtl}
      isNarrow={false}
      quality={{ maxDpr: 1, hasShadows: false }}
      onReady={vi.fn()}
      words={words}
    />,
    { isRtl },
  );
  const seen: number[] = [];
  for (const step of [0, 1, 2, 3, 4, 5]) {
    await at(evenTime.restOf(step), step);
    seen.push(shownIn(root));
  }
  return seen;
}
