import { renderHook } from "@testing-library/react";
import { vi } from "vitest";

import { useColumn } from "@/features/story/scene/kit/use-column";

it("keeps one column for its bar and frees it with the bar", () => {
  const { result, rerender, unmount } = renderHook(() => useColumn(0.5, 0.36));
  const column = result.current;
  rerender();
  expect(result.current).toBe(column);
  const onDispose = vi.fn();
  column.geometry.addEventListener("dispose", onDispose);
  unmount();
  expect(onDispose).toHaveBeenCalledOnce();
});
