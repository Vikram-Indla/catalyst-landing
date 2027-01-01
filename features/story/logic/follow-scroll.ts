import { paceScroll } from "./pace-scroll";
import { story } from "./state";
import type { Timeline } from "./timeline";

function shareThrough(section: HTMLElement): number {
  const { top, height } = section.getBoundingClientRect();
  return -top / Math.max(1, height - window.innerHeight);
}

function showStep(section: HTMLElement, step: number): void {
  for (const words of section.querySelectorAll<HTMLElement>("[data-step]"))
    words.dataset.on = String(Number(words.dataset.step) === step);
}

function fillMarks(section: HTMLElement, time: Timeline, t: number): void {
  for (const mark of section.querySelectorAll<HTMLElement>("[data-mark]")) {
    const share = time.passedOf(Number(mark.dataset.mark), t);
    mark.style.setProperty("--c1-page-filled", String(share));
    if (share > 0 && share < 1) mark.setAttribute("aria-current", "step");
    else mark.removeAttribute("aria-current");
  }
}

/**
 * Follows the scroll through a section: it sets the story's target, shows the words of the step the visitor is at and
 * fills the marks. With motion, the story also keeps its own pace. Returns what stops it.
 */
export function followScroll(section: HTMLElement, time: Timeline, isStill: boolean): () => void {
  let frame = 0;
  let shown = -1;
  const update = () => {
    frame = 0;
    const t = time.timeAt(shareThrough(section));
    const step = time.stepAt(t);
    if (step !== shown) showStep(section, step);
    shown = step;
    fillMarks(section, time, t);
    story.isStill = isStill;
    story.target = isStill ? time.restOf(step) : t;
    story.invalidate?.(4);
  };
  const schedule = () => {
    if (frame === 0) frame = requestAnimationFrame(update);
  };
  update();
  const stopPace = isStill ? undefined : paceScroll(section, time.count);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    stopPace?.();
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}

/** Moves the page to where a chapter of the story begins. */
export function scrollToModule(section: HTMLElement, time: Timeline, module: number): void {
  const top =
    section.offsetTop + time.shareOf(module) * (section.offsetHeight - window.innerHeight);
  window.scrollTo({ top, behavior: "instant" });
}
