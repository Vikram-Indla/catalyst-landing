"use client";

import { StoryFrame } from "@catalyst/design-system";
import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";

import { nth } from "@/shared/functions/list/list";
import { sections } from "@/shared/functions/site/site";

import { followScroll, scrollToModule } from "../../logic/follow-scroll";
import { strataTime } from "../../logic/steps";
import { useMedia } from "../../logic/use-media";
import type { SceneWords } from "../../scene/kit/words";
import { Stage } from "./stage";

const StrataScene = dynamic(async () => (await import("../../scene/strata-scene")).StrataScene, {
  ssr: false,
});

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
  const { goals } = story.scene;
  useEffect(
    () => (root.current === null ? undefined : followScroll(root.current, strataTime, isStill)),
    [isStill],
  );
  return (
    <StoryFrame
      ref={root}
      id={sections.story}
      label={label}
      modules={story.modules}
      steps={story.steps}
      stage={
        <Stage
          label={story.label}
          title={nth(goals, 0).title}
          items={goals.slice(1).map(({ title }) => title)}
          isRtl={isRtl}
          isStill={isStill}
          draw={(frame) => <StrataScene {...frame} words={words} />}
        />
      }
      onPick={(module) => {
        if (root.current !== null) scrollToModule(root.current, strataTime, module);
      }}
    />
  );
}
