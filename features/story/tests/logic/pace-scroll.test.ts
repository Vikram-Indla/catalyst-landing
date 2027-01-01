import { afterEach, beforeEach, vi } from "vitest";

import { paceScroll } from "@/features/story/logic/pace-scroll";

const view = window.innerHeight;
const steps = 6;
const room = steps * 1000;
const page = { y: 0, now: 0 };
let frames: FrameRequestCallback[] = [];
let stop: () => void;
let root: HTMLElement;

function run(seconds: number): void {
  for (let n = 0; n < seconds * 60; n += 1) {
    page.now += 1000 / 60;
    const due = frames;
    frames = [];
    for (const draw of due) draw(page.now);
  }
}

function wheel(deltaY: number, more: WheelEventInit = {}): boolean {
  return root.dispatchEvent(new WheelEvent("wheel", { deltaY, cancelable: true, ...more }));
}

function press(key: string, on: HTMLElement = root, more: KeyboardEventInit = {}): boolean {
  return on.dispatchEvent(
    new KeyboardEvent("keydown", { key, cancelable: true, bubbles: true, ...more }),
  );
}

beforeEach(() => {
  Object.assign(page, { y: 0, now: 0 });
  frames = [];
  vi.stubGlobal("requestAnimationFrame", (draw: FrameRequestCallback) => frames.push(draw));
  vi.stubGlobal("cancelAnimationFrame", () => (frames = []));
  vi.stubGlobal("scrollTo", ({ top = 0 }: ScrollToOptions) => (page.y = top));
  vi.spyOn(window, "scrollY", "get").mockImplementation(() => page.y);
  vi.spyOn(performance, "now").mockImplementation(() => page.now);
  root = document.createElement("section");
  root.innerHTML = "<input /><button></button>";
  document.body.append(root);
  root.getBoundingClientRect = () => new DOMRect(0, -page.y, 100, room + view);
  stop = paceScroll(root, steps);
});

afterEach(() => {
  stop();
  root.remove();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("keeps its pace under a wheel that never stops, and rests when it does", () => {
  for (let n = 0; n < 60; n += 1) {
    expect(wheel(400)).toBe(false);
    run(1 / 60);
  }
  expect(page.y).toBeGreaterThan(200);
  expect(page.y).toBeLessThan(600);
  run(3);
  const rested = page.y;
  run(1);
  expect(page.y).toBe(rested);
  expect(rested).toBeLessThan(900);
});

it("goes with the arrow keys, and a whole step with the space bar", () => {
  expect(press("ArrowDown")).toBe(false);
  run(2);
  expect(page.y).toBeCloseTo(100);
  press("ArrowUp");
  run(2);
  expect(page.y).toBeCloseTo(0);
  press(" ");
  run(6);
  expect(page.y).toBeCloseTo(1000);
  press(" ", root, { shiftKey: true });
  run(6);
  expect(page.y).toBeCloseTo(0);
});

it("lets the page scroll as ever at both ends of the story", () => {
  expect(wheel(-100)).toBe(true);
  page.y = room;
  expect(wheel(100)).toBe(true);
  expect(press("PageDown")).toBe(true);
  page.y = room + 50;
  expect(wheel(-100)).toBe(true);
});

it("leaves zooming, typing, buttons and other keys alone", () => {
  page.y = 500;
  expect(wheel(100, { ctrlKey: true })).toBe(true);
  expect(press("ArrowDown", root, { ctrlKey: true })).toBe(true);
  for (const field of root.querySelectorAll("input")) expect(press("ArrowDown", field)).toBe(true);
  for (const button of root.querySelectorAll("button")) expect(press(" ", button)).toBe(true);
  expect(press("End")).toBe(true);
});

it("gives way when the page is moved by something else", () => {
  page.y = 500;
  wheel(100);
  run(0.1);
  page.y = 3000;
  run(1);
  expect(page.y).toBe(3000);
});
