import { useThree } from "@react-three/fiber";
import { create } from "@react-three/test-renderer";
import type { ReactNode } from "react";
import { type Material, Mesh, MeshBasicMaterial, type Object3D } from "three";
import { afterEach, vi } from "vitest";

import { story } from "@/features/story/logic/state";
import { SettingScope } from "@/features/story/scene/kit/setting";
import { WordsScope } from "@/features/story/scene/kit/words";
import { pen } from "@/packages/design-system/src/test/pen";
import { messagesFor } from "@/shared/i18n/messages";

interface Options {
  readonly isRtl?: boolean;
  readonly isNarrow?: boolean;
  readonly size?: { readonly width: number; readonly height: number };
}

afterEach(() => {
  Object.assign(story, { target: 0, t: 0, pointerX: 0, pointerY: 0, isStill: false });
});

const isMesh = (object: Object3D): object is Mesh => object instanceof Mesh;

/** Every mesh under an object, at any depth. */
export function meshesOf(root: Object3D): readonly Mesh[] {
  const found: Mesh[] = [];
  root.traverse((object) => {
    if (isMesh(object)) found.push(object);
  });
  return found;
}

function isShown(object: Object3D): boolean {
  return object.visible && (object.parent === null || isShown(object.parent));
}

/** How many of the solids and texts under an object can be seen. */
export function shownIn(root: Object3D): number {
  return meshesOf(root).filter(isShown).length;
}

/** The shown solids of one material. */
export function shownWith(root: Object3D, material: Material): readonly Mesh[] {
  return meshesOf(root).filter((mesh) => mesh.material === material && isShown(mesh));
}

/** The strips of text under an object. */
export function textsIn(root: Object3D): readonly Mesh[] {
  return meshesOf(root).filter(
    ({ material }) => material instanceof MeshBasicMaterial && material.map !== null,
  );
}

/**
 * Puts a part of the scene on a stage of its own. `at` moves the story to a moment and draws one frame; `written` is
 * every text the part has drawn so far.
 */
export async function play(
  part: ReactNode,
  { isRtl = false, isNarrow = false, size }: Options = {},
) {
  const write = pen.fillText;
  write.mockClear();
  const held: { clock?: { elapsedTime: number } } = {};
  function Watch() {
    held.clock = useThree((state) => state.clock);
    return null;
  }
  const stage = await create(
    <SettingScope isRtl={isRtl} isNarrow={isNarrow}>
      <WordsScope words={messagesFor(isRtl ? "ar" : "en")}>
        <Watch />
        {part}
      </WordsScope>
    </SettingScope>,
    size,
  );
  await vi.waitFor(() => document.fonts.ready);
  return {
    root: stage.scene.instance,
    at: async (t: number, seconds = 0) => {
      story.t = t;
      if (held.clock !== undefined) held.clock.elapsedTime = seconds;
      await stage.advanceFrames(1, 1 / 60);
    },
    written: () => write.mock.calls.map(([text]) => text),
    leave: () => stage.unmount(),
  };
}

/** How much of a part can be seen at each of some moments. */
export async function seenAt(part: ReactNode, moments: readonly number[]) {
  const { root, at } = await play(part);
  const seen: number[] = [];
  for (const moment of moments) {
    await at(moment, 1);
    seen.push(shownIn(root));
  }
  return seen;
}
