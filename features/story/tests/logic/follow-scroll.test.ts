import { afterEach, beforeEach, vi } from "vitest";

import { followScroll, scrollToModule } from "@/features/story/logic/follow-scroll";
import { story } from "@/features/story/logic/state";
import { moduleStart, restOf, storyLength } from "@/features/story/logic/steps";

const view = window.innerHeight;

function section(): HTMLElement {
  const root = document.createElement("section");
  root.innerHTML = `<p data-step="0"></p><p data-step="13"></p><i data-mark="0"></i><i data-mark="4"></i>`;
  return root;
}

function scrollTo(root: HTMLElement, share: number): void {
  const height = view * 12;
  root.getBoundingClientRect = () => new DOMRect(0, -share * (height - view), 100, height);
}

beforeEach(() => {
  vi.stubGlobal("requestAnimationFrame", (run: () => void) => {
    run();
    return 0;
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  story.invalidate = undefined;
});

it("turns the scroll into the story's time, its words and its marks", () => {
  const root = section();
  const [first, last, firstMark, lastMark] = root.querySelectorAll<HTMLElement>("p, i");
  scrollTo(root, 0.05);
  const stop = followScroll(root, false);
  expect(story.target).toBeCloseTo(0.05 * storyLength);
  expect(first?.dataset.on).toBe("true");
  expect(firstMark).toHaveAttribute("aria-current", "step");
  scrollTo(root, 1);
  story.invalidate = vi.fn();
  window.dispatchEvent(new Event("scroll"));
  expect(story.target).toBe(storyLength);
  expect([first?.dataset.on, last?.dataset.on]).toEqual(["false", "true"]);
  expect(firstMark).not.toHaveAttribute("aria-current");
  expect(lastMark?.style.getPropertyValue("--c1-page-filled")).toBe("1");
  expect(story.invalidate).toHaveBeenCalled();
  stop();
  scrollTo(root, 0);
  window.dispatchEvent(new Event("scroll"));
  expect(story.target).toBe(storyLength);
});

it("jumps from moment to moment for a visitor who asks for less motion", () => {
  const root = section();
  scrollTo(root, 0.02);
  followScroll(root, true)();
  expect(story.isStill).toBe(true);
  expect(story.target).toBe(restOf(0));
});

it("leads to a module by its place in the page", () => {
  const root = section();
  Object.defineProperties(root, {
    offsetTop: { value: 500 },
    offsetHeight: { value: view + storyLength * 100 },
  });
  const tops: (number | undefined)[] = [];
  vi.stubGlobal("scrollTo", ({ top }: ScrollToOptions) => tops.push(top));
  scrollToModule(root, 0);
  scrollToModule(root, 3);
  expect(tops[0]).toBeCloseTo(508, 3);
  expect(tops[1]).toBeCloseTo(500 + (moduleStart(3) + 0.08) * 100, 3);
});
