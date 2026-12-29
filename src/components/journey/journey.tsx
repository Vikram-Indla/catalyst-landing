"use client";

import { useEffect, useRef } from "react";

import type { Content } from "@/content";
import { clamp01, LENGTH, stepAt, STEPS, story } from "@/story/story";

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
  const { journey } = content;

  /** Scrolls to where a module's part of the story begins. */
  const goTo = (module: number) => {
    const section = root.current;
    if (!section) return;
    const { at } = STEPS.find((step) => step.module === module)!;
    window.scrollTo({ top: section.offsetTop + ((at + 0.08) / LENGTH) * (section.offsetHeight - window.innerHeight), behavior: "instant" });
  };

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    let frame = 0;
    let shown = -1;
    const update = () => {
      frame = 0;
      story.rtl = rtl;
      story.narrow = matchMedia(NARROW).matches;
      story.reduced = wantsReducedMotion();
      const box = section.getBoundingClientRect();
      const t = clamp01(-box.top / (box.height - window.innerHeight)) * LENGTH;
      const step = stepAt(t);
      if (step !== shown) {
        shown = step;
        section.querySelectorAll<HTMLElement>("[data-step]").forEach((words, i) => (words.dataset.on = String(i === step)));
        const { module } = STEPS[step]!;
        section.querySelectorAll<HTMLElement>("[data-module]").forEach((mark, i) => {
          mark.dataset.module = i < module ? "past" : i === module ? "now" : "next";
          if (i === module) mark.setAttribute("aria-current", "step");
          else mark.removeAttribute("aria-current");
        });
      }
      story.target = story.reduced ? STEPS[step]!.rest : t;
      // Parts of the scene read each other, so a still scene needs a few frames to agree.
      story.invalidate?.(4);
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
    <section ref={root} id="story" className={styles.journey} aria-label={content.nav.story}>
      <div className={styles.pin}>
        <Stage content={content} />
        <div className={`container ${styles.words}`}>
          {journey.steps.map((step, i) => (
            <div key={step.title} className={styles.step} data-step={i} data-on={i === 0}>
              <p className={styles.module}>{journey.modules[STEPS[i]!.module] ?? journey.result}</p>
              <h2 className="title">{step.title}</h2>
              <p className="lede">{step.body}</p>
            </div>
          ))}
          <nav className={styles.rail} aria-label={content.nav.story}>
            {journey.modules.map((name, i) => (
              <button key={name} type="button" data-module={i === 0 ? "now" : "next"} title={name} aria-label={name} onClick={() => goTo(i)} />
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
