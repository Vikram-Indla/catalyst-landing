import { beforeEach, vi } from "vitest";

import { Inscription, shiftOf } from "@/features/story/scene/kit/ink";
import { pen } from "@/packages/design-system/src/test/pen";

const written = pen.fillText;
const words = { text: "Live", weight: 600, align: "left", isRtl: false } as const;

beforeEach(() => {
  written.mockClear();
});

it("draws a text once, and again only when it changes or is forgotten", () => {
  const strip = new Inscription();
  strip.write(words, "text");
  strip.write(words, "text");
  expect(written).toHaveBeenCalledOnce();
  strip.write({ ...words, text: "Waiting" }, "text");
  expect(written).toHaveBeenCalledTimes(2);
  strip.forget();
  strip.write({ ...words, text: "Waiting" }, "text");
  expect(written).toHaveBeenCalledTimes(3);
});

it("is as wide as its text, or as wide as it was told to be", () => {
  const strip = new Inscription();
  strip.write(words, "text");
  const [short] = strip.sizeFor(0.1);
  strip.write({ ...words, text: "Waiting for approval" }, "text");
  expect(strip.sizeFor(0.1)[0]).toBeGreaterThan(short);
  const fixed = new Inscription(384);
  const [before] = fixed.sizeFor(0.1);
  fixed.write({ ...words, text: "Waiting for approval" }, "text");
  expect(fixed.sizeFor(0.1)[0]).toBe(before);
});

it("lets the scene colour the letters, and frees what it holds", () => {
  const strip = new Inscription();
  const shader = { fragmentShader: "#include <map_fragment>" };
  const { material } = strip;
  Reflect.apply(Reflect.get(material, "onBeforeCompile"), material, [shader]);
  expect(shader.fragmentShader).toContain("diffuseColor.a *=");
  expect(strip.material.customProgramCacheKey()).toBe("ink");
  const onDispose = vi.fn();
  strip.material.addEventListener("dispose", onDispose);
  strip.dispose();
  expect(onDispose).toHaveBeenCalledOnce();
});

it("stands before, on or after its point", () => {
  expect([shiftOf("left", 2), shiftOf("center", 2), shiftOf("right", 2)]).toEqual([1, 0, -1]);
});
