import { AxeBuilder } from "@axe-core/playwright";
import type { Page } from "@playwright/test";

import { hubPath, hubSlugs } from "../../shared/functions/hubs/hubs";
import { sectorPath, sectorSlugs } from "../../shared/functions/sectors/sectors";
import { expect, test } from "../fixtures/landing";

async function scan(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  return violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ html }) => html).join(" ")}`);
}

const spareWidth = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

test("is accessible, fits the screen and reports no problem", async ({
  page,
  locale,
  goToStep,
  problems,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`/${locale}`);
  expect(await scan(page)).toEqual([]);
  await goToStep(8);
  await expect(page.locator("[data-step='8']")).toHaveAttribute("data-on", "true");
  expect(await scan(page)).toEqual([]);
  expect(await spareWidth(page)).toBeLessThanOrEqual(0);
  expect(problems).toEqual([]);
});

const tales = [
  ...hubSlugs.map((slug) => ({ slug, path: hubPath(slug) })),
  ...sectorSlugs.map((slug) => ({ slug, path: sectorPath(slug) })),
];

for (const { slug, path } of tales)
  test(`tells the story of ${slug} and is accessible`, async ({
    page,
    locale,
    words,
    problems,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/${locale}${path}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      { ...words.hubs, ...words.sectors }[slug].steps[0]?.title ?? "",
    );
    await expect(page.locator("#story [data-ready]")).toHaveAttribute("data-ready", "true", {
      timeout: 20_000,
    });
    expect(await scan(page)).toEqual([]);
    expect(await spareWidth(page)).toBeLessThanOrEqual(0);
    expect(problems).toEqual([]);
  });
