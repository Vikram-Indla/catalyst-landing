import { useLocale, useMessages } from "next-intl";

import { directionOf } from "@/shared/i18n/locale";

import { Story } from "./story.client";

/** The story of the goal on the first screen, told while the visitor scrolls. */
export function StorySection() {
  const { shell, story, opening } = useMessages();
  return (
    <Story
      label={shell.nav.story}
      words={{ story, opening }}
      isRtl={directionOf(useLocale()) === "rtl"}
    />
  );
}
