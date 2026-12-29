"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";

import { story } from "@/story/story";

import styles from "./film.module.css";
import { Stills } from "./stills";

const Scene = dynamic(() => import("../three/scene"), { ssr: false });

type Mode = "pending" | "scene" | "stills";

const canUseWebGL = (): boolean => {
  if (new URLSearchParams(location.search).get("webgl") === "0") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
};

/**
 * What stays in view behind the beats. It paints still drawings at once; then, after the first paint and only where
 * WebGL works, it loads the 3D scene and fades it in over them. The scene renders only while the stage is on screen
 * and the tab is visible, at a capped pixel ratio.
 */
export function Stage({ label }: { readonly label: string }) {
  const element = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("pending");
  const [ready, setReady] = useState(false);
  const [live, setLive] = useState(true);
  const [still, setStill] = useState(false);
  const [maxDpr, setMaxDpr] = useState(1.5);

  useEffect(() => {
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      const coarse = matchMedia("(pointer: coarse)").matches;
      setMaxDpr(Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.5));
      setStill(story.reduced);
      setMode(canUseWebGL() ? "scene" : "stills");
    };
    const idle = window.requestIdleCallback?.(start, { timeout: 1200 }) ?? window.setTimeout(start, 300);
    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  useEffect(() => {
    const node = element.current;
    if (!node) return;
    let seen = true;
    const sync = () => setLive(seen && document.visibilityState === "visible");
    const observer = new IntersectionObserver(([entry]) => {
      seen = entry?.isIntersecting ?? true;
      sync();
    });
    observer.observe(node);
    document.addEventListener("visibilitychange", sync);
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      story.px = (event.clientX / window.innerWidth) * 2 - 1;
      story.py = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  const onReady = useCallback(() => setReady(true), []);

  return (
    <div ref={element} className={styles.stage} role="img" aria-label={label} data-ready={ready} data-mode={mode}>
      <Stills />
      {mode === "scene" ? (
        <div className={styles.canvas}>
          <Scene live={live} still={still} maxDpr={maxDpr} onReady={onReady} />
        </div>
      ) : null}
      <div className={styles.shade} />
    </div>
  );
}
