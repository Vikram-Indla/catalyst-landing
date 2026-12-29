import { rootFrom } from "./lib.mjs";

const checks = [
  "comments",
  "directives",
  "no-dot-separator",
  "banned-names",
  "no-secrets",
  "no-private-words",
  "client-allowlist",
  "no-intrinsic-outside-base",
  "component-shape",
  "no-hardcoded-values",
  "no-hardcoded-copy",
  "messages-parity",
  "folders",
  "levels",
  "spec-per-source",
];

const root = rootFrom();
let failed = 0;
for (const name of checks) {
  const check = await import(new URL(`./${name}.mjs`, import.meta.url).href);
  failed += await check.main(root);
}
process.exit(failed === 0 ? 0 : 1);
