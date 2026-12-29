import { clamp01 } from "./easing";
import { story } from "./state";
import { moduleShare, moduleStart, restOf, stepAt, storyLength } from "./steps";

function storyTime(section: HTMLElement): number {
  const { top, height } = section.getBoundingClientRect();
  return clamp01(-top / Math.max(1, height - window.innerHeight)) * storyLength;
}

function showStep(section: HTMLElement, step: number): void {
  for (const words of section.querySelectorAll<HTMLElement>("[data-step]"))
    words.dataset.on = String(Number(words.dataset.step) === step);
}

function fillMarks(section: HTMLElement, t: number): void {
  for (const mark of section.querySelectorAll<HTMLElement>("[data-mark]")) {
    const share = moduleShare(Number(mark.dataset.mark), t);
    mark.style.setProperty("--c1-page-filled", String(share));
    if (share > 0 && share < 1) mark.setAttribute("aria-current", "step");
    else mark.removeAttribute("aria-current");
  }
}

/**
 * Follows the scroll through a section: it sets the story's target, shows the words of the step the visitor is at and
 * fills the marks. Returns what stops it.
 */
export function followScroll(section: HTMLElement, isStill: boolean): () => void {
  let frame = 0;
  let shown = -1;
  const update = () => {
    frame = 0;
    const t = storyTime(section);
    const step = stepAt(t);
    if (step !== shown) showStep(section, step);
    shown = step;
    fillMarks(section, t);
    story.isStill = isStill;
    story.target = isStill ? restOf(step) : t;
    story.invalidate?.(4);
  };
  const schedule = () => {
    if (frame === 0) frame = requestAnimationFrame(update);
  };
  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}

/** Moves the page to where a module's part of the story begins. */
export function scrollToModule(section: HTMLElement, module: number): void {
  const share = (moduleStart(module) + 0.08) / storyLength;
  const top = section.offsetTop + share * (section.offsetHeight - window.innerHeight);
  window.scrollTo({ top, behavior: "instant" });
}
