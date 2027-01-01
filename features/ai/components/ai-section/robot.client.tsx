"use client";

import { RobotStand } from "@catalyst/design-system";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

import { SceneGuard } from "@/features/story/components/story-section/scene-guard";
import { followStage } from "@/features/story/logic/follow-stage";
import { useMedia } from "@/features/story/logic/use-media";
import { useQuality } from "@/features/story/logic/use-quality";
import { isDark, subscribeTheme } from "@/shared/functions/theme/theme";

const WriterScene = dynamic(
  async () => (await import("@/features/story/scene/robot/writer-scene")).WriterScene,
  { ssr: false },
);

const lightOnTheServer = () => false;

/** The robot above the example. It is fetched when the visitor comes near, and rests when they have gone. */
export function Robot({ isRtl }: { readonly isRtl: boolean }) {
  const stand = useRef<HTMLDivElement>(null);
  const [isReady, setReady] = useState(false);
  const [isLive, setLive] = useState(false);
  const [hasCome, setCome] = useState(false);
  const quality = useQuality();
  const isStill = useMedia("(prefers-reduced-motion: reduce)");
  const dark = useSyncExternalStore(subscribeTheme, isDark, lightOnTheServer);
  useEffect(() => {
    if (stand.current === null) return undefined;
    return followStage(stand.current, (isNear) => {
      setLive(isNear);
      if (isNear) setCome(true);
    });
  }, []);
  const onFail = useCallback(() => {
    setReady(false);
  }, []);
  return (
    <RobotStand ref={stand} isReady={isReady}>
      {quality === undefined || !hasCome ? null : (
        <SceneGuard onFail={onFail}>
          <WriterScene
            theme={dark ? "dark" : "light"}
            isLive={isLive}
            isStill={isStill}
            isRtl={isRtl}
            quality={quality}
            onReady={setReady}
          />
        </SceneGuard>
      )}
    </RobotStand>
  );
}
