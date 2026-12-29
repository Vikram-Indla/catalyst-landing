"use client";

import { StoryFrame } from "@catalyst/design-system";
import { useEffect, useRef } from "react";

import { nth } from "@/shared/functions/list/list";
import { sections } from "@/shared/functions/site/site";

import { followScroll, scrollToModule } from "../../logic/follow-scroll";
import { steps } from "../../logic/steps";
import { useMedia } from "../../logic/use-media";
import type { SceneWords } from "../../scene/kit/setting";
import { Stage } from "./stage";

interface StoryProps {
  readonly label: string;
  readonly words: SceneWords;
  readonly isRtl: boolean;
}

/** The view stays still while scrolling moves the story on: the words of one step, and the scene beside them. */
export function Story({ label, words, isRtl }: StoryProps) {
  const root = useRef<HTMLElement>(null);
  const isStill = useMedia("(prefers-reduced-motion: reduce)");
  const { story } = words;
  useEffect(
    () => (root.current === null ? undefined : followScroll(root.current, isStill)),
    [isStill],
  );
  return (
    <StoryFrame
      ref={root}
      id={sections.story}
      label={label}
      modules={story.modules}
      steps={story.steps.map(({ title, body }, index) => ({
        module:
          index === 0 ? story.before : (story.modules[nth(steps, index).module] ?? story.result),
        title,
        body,
      }))}
      stage={<Stage words={words} isRtl={isRtl} isStill={isStill} />}
      onPick={(module) => {
        if (root.current !== null) scrollToModule(root.current, module);
      }}
    />
  );
}
