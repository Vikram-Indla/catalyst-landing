import { afterEach, beforeEach, vi } from "vitest";

import { followScroll, scrollToModule } from "@/features/story/logic/follow-scroll";
import { story } from "@/features/story/logic/state";
import { storyLength, strataTime } from "@/features/story/logic/steps";

const view = window.innerHeight;

function section(): HTMLElement {
  const root = document.createElement("section");
  root.innerHTML = `<p data-step="0"></p><p data-step="16"></p><i data-mark="0"></i><i data-mark="4"></i>`;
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
  const stop = followScroll(root, strataTime, false);
  expect(story.target).toBeCloseTo(strataTime.timeAt(0.05));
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
  followScroll(root, strataTime, true)();
  expect(story.isStill).toBe(true);
  expect(story.target).toBe(strataTime.restOf(0));
});

it("leads to a chapter by its place in the page", () => {
  const root = section();
  Object.defineProperties(root, {
    offsetTop: { value: 500 },
    offsetHeight: { value: view + 1000 },
  });
  const tops: (number | undefined)[] = [];
  vi.stubGlobal("scrollTo", ({ top }: ScrollToOptions) => tops.push(top));
  scrollToModule(root, strataTime, 0);
  scrollToModule(root, strataTime, 3);
  expect(tops[0]).toBeCloseTo(500 + strataTime.shareOf(0) * 1000, 3);
  expect(tops[1]).toBeCloseTo(500 + strataTime.shareOf(3) * 1000, 3);
});
