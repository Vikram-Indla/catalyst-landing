"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

import { isDark, subscribeTheme } from "@/components/site/theme";
import type { Content } from "@/content";
import { story } from "@/story/story";

import styles from "./journey.module.css";

const Scene = dynamic(() => import("../three/scene"), { ssr: false });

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
 * The objects beside the words. A plain drawing of the goal and its work stands there first, and stays where WebGL
 * does not work; elsewhere the 3D scene takes its place. The scene runs only while it is on screen.
 */
export function Stage({ content }: { readonly content: Content }) {
  const element = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(false);
  const [ready, setReady] = useState(false);
  const [live, setLive] = useState(false);
  const [still, setStill] = useState(false);
  const [maxDpr, setMaxDpr] = useState(1.5);
  const [shadows, setShadows] = useState(true);
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => false);

  useEffect(() => {
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      const coarse = matchMedia("(pointer: coarse)").matches;
      setMaxDpr(Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 1.75));
      setShadows(!coarse);
      setStill(story.reduced);
      setScene(canUseWebGL());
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
    let seen = false;
    const sync = () => setLive(seen && document.visibilityState === "visible");
    const observer = new IntersectionObserver(
      ([entry]) => {
        seen = entry?.isIntersecting ?? true;
        sync();
      },
      { rootMargin: "30% 0px" },
    );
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
    <div ref={element} className={styles.stage} role="img" aria-label={content.journey.label} data-ready={ready}>
      <div className={styles.drawing}>
        <p className={styles.drawnGoal}>{content.goal.title}</p>
        <ul>
          {content.goal.work.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
      {scene ? (
        <div className={styles.canvas}>
          <Scene live={live} still={still} maxDpr={maxDpr} theme={dark ? "dark" : "light"} shadows={shadows} onReady={onReady} />
        </div>
      ) : null}
    </div>
  );
}
