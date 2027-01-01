import { expect, test } from "../fixtures/landing";

test("plays the story with the scroll, one step's words at a time", async ({
  page,
  locale,
  words,
  goToStep,
  problems,
}) => {
  await page.goto(`/${locale}`);
  await expect(page.locator("#story [data-ready]")).toHaveAttribute("data-ready", "true", {
    timeout: 20_000,
  });
  await expect(page.locator("#story canvas")).toBeVisible();
  for (const step of [0, 11, 16]) {
    await goToStep(step);
    await expect(page.locator("[data-step][data-on='true']")).toHaveCount(1);
    await expect(page.locator(`[data-step='${step}'] h2`)).toBeVisible();
    await expect(page.locator(`[data-step='${step}'] h2`)).toHaveText(
      words.story.steps[step]?.title ?? "",
    );
  }
  expect(problems).toEqual([]);
});

test("leads to a chapter from its mark, also by keyboard", async ({ page, locale, words }) => {
  await page.goto(`/${locale}`);
  const mark = page.getByRole("button", { name: words.story.modules[3] ?? "", exact: true });
  await mark.focus();
  await page.keyboard.press("Enter");
  await expect(mark).toHaveAttribute("aria-current", "step");
  await expect(page.locator("[data-step='11']")).toHaveAttribute("data-on", "true");
});

test("tells the whole story without 3D", async ({ page, locale, words, goToStep, problems }) => {
  await page.addInitScript(() => {
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", { value: () => null });
  });
  await page.goto(`/${locale}`);
  await goToStep(16);
  await expect(page.locator("#story canvas")).toHaveCount(0);
  await expect(
    page.locator("#story").getByText(words.story.scene.goals[0]?.title ?? "", { exact: true }),
  ).toBeVisible();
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

test("keeps an unhurried pace under a wheel that never stops", async ({
  page,
  locale,
  isMobile,
}) => {
  test.skip(isMobile, "A phone has no wheel");
  await page.goto(`/${locale}/features/tests`);
  const placeNow = () =>
    page.locator("#story").evaluate((story) => {
      const { top, height } = story.getBoundingClientRect();
      return { step: (-top / (height - window.innerHeight)) * 6, at: performance.now() / 1000 };
    });
  await page.locator("#story").evaluate((story) => {
    const top = story.getBoundingClientRect().top + window.scrollY + 1;
    window.scrollTo({ top, behavior: "instant" });
  });
  await page.mouse.move(700, 500);
  const before = await placeNow();
  for (let turn = 0; turn < 12; turn += 1) await page.mouse.wheel(0, 900);
  const after = await placeNow();
  expect(after.step).toBeGreaterThan(before.step);
  expect(after.step - before.step).toBeLessThan(0.3 + (after.at - before.at) * 0.5);
});
