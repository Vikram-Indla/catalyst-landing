import { expect, test } from "../fixtures/landing";

test("plays the story with the scroll, one step's words at a time", async ({
  page,
  locale,
  words,
  goToTime,
  problems,
}) => {
  await page.goto(`/${locale}`);
  await expect(page.locator("#story [data-ready]")).toHaveAttribute("data-ready", "true", {
    timeout: 20_000,
  });
  await expect(page.locator("#story canvas")).toBeVisible();
  for (const [t, step] of [
    [0.5, 0],
    [7.4, 10],
    [11, 16],
  ] as const) {
    await goToTime(t);
    await expect(page.locator("[data-step][data-on='true']")).toHaveCount(1);
    await expect(page.locator(`[data-step='${step}'] h2`)).toBeVisible();
    await expect(page.locator(`[data-step='${step}'] h2`)).toHaveText(
      words.story.steps[step]?.title ?? "",
    );
  }
  expect(problems).toEqual([]);
});

test("leads to a module from its mark, also by keyboard", async ({ page, locale, words }) => {
  await page.goto(`/${locale}`);
  const mark = page.getByRole("button", { name: words.story.modules[5] ?? "", exact: true });
  await mark.focus();
  await page.keyboard.press("Enter");
  await expect(mark).toHaveAttribute("aria-current", "step");
  await expect(page.locator("[data-step='10']")).toHaveAttribute("data-on", "true");
});

test("tells the whole story without 3D", async ({ page, locale, words, goToTime, problems }) => {
  await page.addInitScript(() => {
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", { value: () => null });
  });
  await page.goto(`/${locale}`);
  await goToTime(11);
  await expect(page.locator("#story canvas")).toHaveCount(0);
  await expect(page.locator("#story").getByText(words.opening.goal.title)).toBeVisible();
  await expect(page.locator("[data-step='16'] h2")).toBeVisible();
  expect(problems).toEqual([]);
});

test("does not load the scene before the page has settled", async ({ page, locale }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "requestIdleCallback", { value: () => 0 });
  });
  await page.goto(`/${locale}`, { waitUntil: "networkidle" });
  await expect(page.locator("#story canvas")).toHaveCount(0);
  await expect(page.locator("#story [data-ready]")).toHaveAttribute("data-ready", "false");
});
