import { sections } from "@/shared/functions/site/site";

it("gives every section an address of its own", () => {
  const names = Object.values(sections);
  expect(new Set(names).size).toBe(names.length);
  for (const name of names) expect(name).toMatch(/^[a-z]+$/);
});
