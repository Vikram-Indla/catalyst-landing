import { afterEach, vi } from "vitest";

import { followStage } from "@/features/story/logic/follow-stage";
import { story } from "@/features/story/logic/state";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function watch() {
  const seen: { tell?: (entries: readonly { isIntersecting: boolean }[]) => void } = {};
  const disconnect = vi.fn();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe = vi.fn();
      disconnect = disconnect;
      constructor(tell: (entries: readonly { isIntersecting: boolean }[]) => void) {
        seen.tell = tell;
      }
    },
  );
  const onLive = vi.fn();
  const stop = followStage(document.body, onLive);
  return { seen, disconnect, onLive, stop };
}

it("runs the scene only while it is near and the tab is open", () => {
  const { seen, disconnect, onLive, stop } = watch();
  seen.tell?.([{ isIntersecting: true }]);
  expect(onLive).toHaveBeenLastCalledWith(true);
  vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
  document.dispatchEvent(new Event("visibilitychange"));
  expect(onLive).toHaveBeenLastCalledWith(false);
  stop();
  expect(disconnect).toHaveBeenCalledOnce();
});

it("leans with a mouse and not with a finger", () => {
  const { stop } = watch();
  const move = (pointerType: string, clientX: number) => {
    const event = new MouseEvent("pointermove", { clientX, clientY: 0 });
    window.dispatchEvent(Object.assign(event, { pointerType }));
  };
  move("mouse", window.innerWidth);
  expect([story.pointerX, story.pointerY]).toEqual([1, -1]);
  move("touch", 0);
  expect(story.pointerX).toBe(1);
  stop();
});
