import { readFileSync } from "node:fs";
import { join } from "node:path";

import type { Gap } from "../../src/tokens";

const gaps: readonly Gap[] = ["050", "100", "150", "200", "300", "400", "600"];
const source = (path: string) =>
  readFileSync(join(process.cwd(), "packages/design-system/src", path), "utf8");

it("has a space token for every gap, and a stack that uses it", () => {
  const [tokens, stack] = [source("tokens/tokens.css"), source("base/stack/index.module.css")];
  for (const gap of gaps) {
    expect(tokens).toContain(`--c1-space-${gap}:`);
    expect(stack).toContain(`var(--c1-space-${gap})`);
  }
});
