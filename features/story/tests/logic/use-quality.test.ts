import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

import { canDraw3d } from "@/features/story/logic/quality";
import { useQuality } from "@/features/story/logic/use-quality";

vi.mock("@/features/story/logic/quality", async (load) => ({
  ...(await load<typeof import("@/features/story/logic/quality")>()),
  canDraw3d: vi.fn(() => true),
}));

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

it("decides once the page has settled", () => {
  const { result } = renderHook(useQuality);
  expect(result.current).toBeUndefined();
  act(() => {
    vi.runAllTimers();
  });
  expect(result.current?.maxDpr).toBeGreaterThanOrEqual(1);
});

it("draws nothing where there is no 3D", () => {
  vi.mocked(canDraw3d).mockReturnValueOnce(false);
  const { result } = renderHook(useQuality);
  act(() => {
    vi.runAllTimers();
  });
  expect(result.current).toBeUndefined();
});

it("uses the browser's own idle moment and gives it back", () => {
  const cancel = vi.fn();
  vi.stubGlobal("requestIdleCallback", () => 7);
  vi.stubGlobal("cancelIdleCallback", cancel);
  renderHook(useQuality).unmount();
  expect(cancel).toHaveBeenCalledWith(7);
});
