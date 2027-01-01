import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";

import { range } from "@/shared/functions/list/list";

import { arc } from "../../logic/easing";
import { moodAt, sheetAt, writingAt } from "../../logic/robot";
import { applyPalette } from "../kit/palette";
import { SettingScope } from "../kit/setting";
import { Lights } from "../lights";
import { Move } from "../parts/move";
import { Slab } from "../parts/slab";
import type { SceneFrame } from "../scene";
import { Robot } from "./robot";

/** The robot of the AI section and the sheets it writes, which drop behind the card below it. */
export function Writer() {
  useState(applyPalette);
  return (
    <>
      <Lights hasShadows={false} />
      <Move pose={() => ({ y: 0, size: 1.5 })}>
        <Robot mood={(_, seconds) => moodAt(writingAt(seconds), seconds)} />
      </Move>
      {range(4).map((n) => (
        <Move
          key={n}
          pose={(_, seconds) => {
            const k = sheetAt(n, seconds);
            const side = n % 2 === 0 ? 1 : -1;
            return {
              x: side * (0.5 + k * 1.1),
              y: -0.2 + arc(Math.min(1, k * 1.3)) * 0.9 - k * k * 2.6,
              z: 0.5,
              tilt: side * k * -1.1,
              turn: k * 2.4,
              size: k >= 1 ? 0 : Math.min(1, k * 7),
            };
          }}
        >
          <Slab size={[0.5, 0.64, 0.05]} round={0.08} tone="sky" />
          <Slab size={[0.3, 0.05, 0.08]} tone="paper" at={[0, 0.12, 0]} />
          <Slab size={[0.22, 0.05, 0.08]} tone="paper" at={[0, -0.04, 0]} />
        </Move>
      ))}
    </>
  );
}

type WriterSceneProps = Omit<SceneFrame, "isNarrow">;

/** The robot at its writing, on a canvas of its own. It runs by the clock, and stands still for less motion. */
export function WriterScene({ theme, isLive, isStill, isRtl, quality, onReady }: WriterSceneProps) {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      onReady(true);
    });
    return () => {
      cancelAnimationFrame(frame);
    };
  }, [onReady]);
  return (
    <Canvas
      key={theme}
      flat
      dpr={[1, quality.maxDpr]}
      frameloop={isStill ? "demand" : isLive ? "always" : "never"}
      gl={{ antialias: true, alpha: true, stencil: false }}
      camera={{ fov: 28, near: 1, far: 20, position: [0, 0, 6.6] }}
      aria-hidden
    >
      <SettingScope isRtl={isRtl} isNarrow={false}>
        <Writer />
      </SettingScope>
    </Canvas>
  );
}
