import { vi } from "vitest";

/** What stands in for a canvas's pen in the tests, which have none; it remembers what it wrote. */
export const pen = {
  measureText: (text: string) => ({ width: text.length * 40 }),
  fillText: vi.fn<(text: string, x: number, y: number) => void>(),
  clearRect: vi.fn(),
  scale: vi.fn(),
  fill: vi.fn(),
};
