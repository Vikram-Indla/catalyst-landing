import { render } from "@testing-library/react";
import { vi } from "vitest";

import { SceneGuard } from "@/features/story/components/story-section/scene-guard";

function Broken(): never {
  throw new Error("lost");
}

it("shows its scene", () => {
  const { container } = render(<SceneGuard onFail={vi.fn()}>Scene</SceneGuard>);
  expect(container).toHaveTextContent("Scene");
});

it("takes a broken scene away and says so", () => {
  const quiet = vi.spyOn(console, "error").mockReturnValue(undefined);
  const onFail = vi.fn();
  const { container } = render(
    <SceneGuard onFail={onFail}>
      <Broken />
    </SceneGuard>,
  );
  expect(onFail).toHaveBeenCalledOnce();
  expect(container).toBeEmptyDOMElement();
  quiet.mockRestore();
});
