import { useLocale, useMessages } from "next-intl";

import { directionOf } from "@/shared/i18n/locale";

import type { Tale } from "../../scene/hubs/hub-stage";
import { Story } from "./story.client";

interface TaleStoryProps {
  readonly tale: Tale;
}

/** The story of a hub or of a sector, which opens its page and is told while the visitor scrolls. */
export function TaleStory({ tale }: TaleStoryProps) {
  const { shell, hubs, sectors } = useMessages();
  const { steps, marks, stage, scene } = { ...hubs, ...sectors }[tale];
  return (
    <Story
      tale={tale}
      label={{ ...shell.hubs, ...shell.sectors }[tale].name}
      hint={hubs.scroll}
      told={{ steps, marks, stage }}
      words={scene}
      isRtl={directionOf(useLocale()) === "rtl"}
    />
  );
}
