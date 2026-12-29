import { renderHook } from "@testing-library/react";
import { vi } from "vitest";

import { useRibbon } from "@/features/story/scene/kit/use-ribbon";

it("keeps one line for its part and frees it with the part", () => {
  const { result, rerender, unmount } = renderHook(() => useRibbon(8, 0.03));
  const line = result.current;
  rerender();
  expect(result.current).toBe(line);
  const onDispose = vi.fn();
  line.geometry.addEventListener("dispose", onDispose);
  unmount();
  expect(onDispose).toHaveBeenCalledOnce();
});
