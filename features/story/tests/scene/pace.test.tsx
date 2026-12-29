import { create } from "@react-three/test-renderer";
import { vi } from "vitest";

import { Pace } from "@/features/story/scene/pace";

async function run(seconds: number) {
  const onSlow = vi.fn();
  const stage = await create(<Pace onSlow={onSlow} />);
  await stage.advanceFrames(200, seconds);
  return onSlow;
}

it("speaks up once when the frames come slowly", async () => {
  expect(await run(1 / 20)).toHaveBeenCalledOnce();
});

it("says nothing on a quick device, or about a tab that was away", async () => {
  expect(await run(1 / 60)).not.toHaveBeenCalled();
  expect(await run(3)).not.toHaveBeenCalled();
});
