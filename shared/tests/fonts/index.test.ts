import { vi } from "vitest";

import { fontClassName } from "@/shared/fonts";

vi.mock("next/font/local", () => ({
  default: ({ variable }: { readonly variable: string }) => ({ variable }),
}));
vi.mock("next/font/google", () => ({
  Noto_Sans_Arabic: ({ variable }: { readonly variable: string }) => ({ variable }),
}));

it("loads the three faces under the names the tokens expect", () => {
  expect(fontClassName.split(" ")).toEqual([
    "--c1-font-family-sans",
    "--c1-font-family-mono",
    "--c1-font-family-arabic",
  ]);
});
