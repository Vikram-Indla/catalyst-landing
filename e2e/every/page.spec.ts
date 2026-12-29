import { AxeBuilder } from "@axe-core/playwright";

import { expect, test } from "../fixtures/landing";

test("is accessible, fits the screen and reports no problem", async ({
  page,
  locale,
  goToTime,
  problems,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`/${locale}`);
  const scan = async () => {
    const { violations } = await new AxeBuilder({ page }).analyze();
    return violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ html }) => html).join(" ")}`);
  };
  expect(await scan()).toEqual([]);
  await goToTime(5);
  await expect(page.locator("[data-step='6']")).toHaveAttribute("data-on", "true");
  expect(await scan()).toEqual([]);
  const spare = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(spare).toBeLessThanOrEqual(0);
  expect(problems).toEqual([]);
});
