import { createElement } from "react";
import type { Group } from "three";
import { vi } from "vitest";

import { story } from "@/features/story/logic/state";
import { unfold, useAct, useMade } from "@/features/story/scene/kit/use-act";

import { play } from "../play";

it("moves its object with the story, and without the clock for less motion", async () => {
  const act = vi.fn();
  function Part() {
    return createElement("group", { ref: useAct<Group>(act) });
  }
  const { at } = await play(createElement(Part));
  await at(2, 5);
  expect(act).toHaveBeenLastCalledWith(expect.anything(), 2, 5);
  story.isStill = true;
  await at(3, 6);
  expect(act).toHaveBeenLastCalledWith(expect.anything(), 3, 0);
});

it("frees what it made when the part goes", async () => {
  const dispose = vi.fn();
  const make = () => ({ dispose });
  function Part() {
    useMade(make);
    return null;
  }
  const { leave } = await play(createElement(Part));
  expect(dispose).not.toHaveBeenCalled();
  await leave();
  expect(dispose).toHaveBeenCalledOnce();
});

it("hides what has not grown yet", () => {
  const item = { visible: true, scale: { setY: vi.fn() } };
  unfold(item, 0);
  expect(item.visible).toBe(false);
  expect(item.scale.setY).toHaveBeenCalledWith(0.001);
  unfold(item, 0.5);
  expect(item.visible).toBe(true);
});
