import { StageFrame } from "@catalyst/design-system";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

import { isDark, subscribeTheme } from "@/shared/functions/theme/theme";

import { followStage } from "../../logic/follow-stage";
import { useMedia } from "../../logic/use-media";
import { useQuality } from "../../logic/use-quality";
import type { SceneWords } from "../../scene/kit/setting";
import { SceneGuard } from "./scene-guard";

const Scene = dynamic(async () => (await import("../../scene/scene")).Scene, { ssr: false });

interface StageProps {
  readonly words: SceneWords;
  readonly isRtl: boolean;
  readonly isStill: boolean;
}

const lightOnTheServer = () => false;

/** The scene beside the words. It loads after the page and runs only while it is on screen; a drawing stands in for it. */
export function Stage({ words, isRtl, isStill }: StageProps) {
  const stage = useRef<HTMLDivElement>(null);
  const [isReady, setReady] = useState(false);
  const [isLive, setLive] = useState(false);
  const quality = useQuality();
  const isNarrow = useMedia("(max-width: 767px)");
  const dark = useSyncExternalStore(subscribeTheme, isDark, lightOnTheServer);
  const { story, opening } = words;
  useEffect(() => (stage.current === null ? undefined : followStage(stage.current, setLive)), []);
  const onFail = useCallback(() => {
    setReady(false);
  }, []);
  return (
    <StageFrame
      ref={stage}
      label={story.label}
      title={opening.goal.title}
      items={opening.goal.work}
      isReady={isReady}
    >
      {quality === undefined ? null : (
        <SceneGuard onFail={onFail}>
          <Scene
            words={words}
            theme={dark ? "dark" : "light"}
            isLive={isLive}
            isStill={isStill}
            isRtl={isRtl}
            isNarrow={isNarrow}
            quality={quality}
            onReady={setReady}
          />
        </SceneGuard>
      )}
    </StageFrame>
  );
}
