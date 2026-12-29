"use client";

import { useEffect, useRef } from "react";

import type { Content } from "@/content";
import { chapterAt, CHAPTERS, clamp01, settled, story } from "@/story/story";

import styles from "./journey.module.css";
import { Stage } from "./stage";

const NARROW = "(max-width: 899px)";
const REDUCED = "(prefers-reduced-motion: reduce)";

/** True when the visitor, or `?motion=reduce` in the address, asks for less motion. */
const wantsReducedMotion = (): boolean =>
  new URLSearchParams(location.search).get("motion") === "reduce" || matchMedia(REDUCED).matches;

interface JourneyProps {
  readonly content: Content;
  readonly rtl: boolean;
}

/** The story of the goal on the first screen. The view stays still while scrolling moves the story on. */
export function Journey({ content, rtl }: JourneyProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      story.rtl = rtl;
      story.narrow = matchMedia(NARROW).matches;
      story.reduced = wantsReducedMotion();
      const box = section.getBoundingClientRect();
      const t = clamp01(-box.top / (box.height - window.innerHeight)) * CHAPTERS;
      const chapter = chapterAt(t);
      section.dataset.chapter = String(chapter);
      story.target = story.reduced ? settled(chapter) : t;
      story.invalidate?.();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    const motion = matchMedia(REDUCED);
    motion.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [rtl]);

  return (
    <section ref={root} id="story" className={styles.journey} data-chapter="0" aria-label={content.nav.story}>
      <div className={styles.pin}>
        <Stage content={content} />
        <div className={`container ${styles.words}`}>
          {content.journey.chapters.map((chapter, i) => (
            <div key={chapter.module} className={styles.chapter} data-n={i}>
              <p className={styles.module}>{chapter.module}</p>
              <h2 className="title">{chapter.title}</h2>
              <p className="lede">{chapter.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
