"use client";

import { type ReactNode, useEffect, useRef } from "react";

import { anim, BEATS, clamp01, litModule, settled, story } from "@/story/story";

import styles from "./film.module.css";
import { Stage } from "./stage";

interface FilmProps {
  readonly rtl: boolean;
  readonly label: string;
  readonly children: ReactNode;
}

const NARROW = "(max-width: 899px)";
const REDUCED = "(prefers-reduced-motion: reduce)";

/** True when the visitor, or `?motion=reduce` in the address, asks for less motion. */
const wantsReducedMotion = (): boolean =>
  new URLSearchParams(location.search).get("motion") === "reduce" || matchMedia(REDUCED).matches;

/**
 * The scroll film: a stage that stays in view while the page's beats scroll over it. It turns the scroll position
 * into film time for the 3D scene, marks the beat in view, and lights the STRATA module the scene is showing.
 */
export function Film({ rtl, label, children }: FilmProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const film = root.current;
    if (!film) return;
    const beats = Array.from(film.querySelectorAll<HTMLElement>("[data-beat]"));
    const modules = Array.from(film.querySelectorAll<HTMLElement>("[data-module]"));
    let spans: { top: number; height: number }[] = [];
    let frame = 0;
    let lit = -2;
    let active = -1;

    const measure = () => {
      const offset = film.getBoundingClientRect().top + window.scrollY;
      spans = beats.map((beat) => ({ top: offset + beat.offsetTop, height: beat.offsetHeight }));
      story.narrow = matchMedia(NARROW).matches;
      story.reduced = wantsReducedMotion();
      story.rtl = rtl;
      film.dataset.motion = story.reduced ? "reduced" : "full";
    };

    const update = () => {
      frame = 0;
      const view = window.innerHeight;
      const y = window.scrollY + (story.narrow ? view * 0.5 : 0);
      let t = 0;
      let now = 0;
      spans.forEach((span, i) => {
        t += clamp01((y - span.top) / span.height);
        if (y + view * (story.narrow ? 0.1 : 0.45) >= span.top) now = i;
        beats[i]!.dataset.on = String(y > span.top - view * 0.62 && y < span.top + span.height - view * 0.4);
      });
      story.target = story.reduced ? settled(now) : Math.min(t, BEATS);
      if (story.reduced) story.t = story.target;
      beats.forEach((beat, i) => (beat.dataset.phase = i === 0 || i === 2 || anim(i, story.target) > 0.45 ? "1" : "0"));
      if (now !== active) {
        active = now;
        film.dataset.beat = String(now);
      }
      const next = litModule(story.target);
      if (next !== lit) {
        lit = next;
        modules.forEach((item, i) => (item.dataset.lit = String(i === next)));
      }
      const over = film.getBoundingClientRect().bottom <= 64 ? "page" : "film";
      if (document.documentElement.dataset.over !== over) document.documentElement.dataset.over = over;
      story.invalidate?.();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const remeasure = () => {
      measure();
      schedule();
    };

    measure();
    update();
    const resize = new ResizeObserver(remeasure);
    resize.observe(film);
    const motion = matchMedia(REDUCED);
    motion.addEventListener("change", remeasure);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", remeasure);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      motion.removeEventListener("change", remeasure);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", remeasure);
    };
  }, [rtl]);

  return (
    <div ref={root} className={`${styles.film} onInk`} data-beat="0" id="top">
      <div className={styles.track}>
        <Stage label={label} />
      </div>
      {children}
    </div>
  );
}
