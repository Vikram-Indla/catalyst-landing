interface StoryState {
  target: number;
  t: number;
  pointerX: number;
  pointerY: number;
  isStill: boolean;
  invalidate: ((frames?: number) => void) | undefined;
}

/**
 * Where the story is. The page writes `target` as it scrolls; the scene follows it with `t` and reads that every frame,
 * so scrolling never renders the page again. `isStill` is for less motion, `invalidate` asks the scene for a frame.
 */
export const story: StoryState = {
  target: 0,
  t: 0,
  pointerX: 0,
  pointerY: 0,
  isStill: false,
  invalidate: undefined,
};
