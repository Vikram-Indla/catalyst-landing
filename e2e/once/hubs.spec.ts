import type { Page } from "@playwright/test";

import { expect, test } from "../fixtures/landing";

async function expectTop(page: Page) {
  await expect(page.locator("#story [data-ready]")).toHaveAttribute("data-ready", "true", {
    timeout: 20_000,
  });
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
}

test("opens a hub's page from the menu, at its top", async ({ page, locale, words, isMobile }) => {
  await page.goto(`/${locale}`);
  await page.locator("footer").scrollIntoViewIfNeeded();
  const { nav, hubs } = words.shell;
  if (isMobile) await page.getByRole("button", { name: nav.menu, exact: true }).click();
  else await page.getByRole("button", { name: nav.features, exact: true }).hover();
  await page
    .getByRole("list", { name: nav.features })
    .getByRole("link", { name: hubs.tests.name })
    .click();
  await expect(page).toHaveURL(new RegExp(`/${locale}/features/tests$`));
  await expectTop(page);
});

test("leads from the question on the first page to the visitor's own industry", async ({
  page,
  locale,
  words,
}) => {
  await page.goto(`/${locale}`);
  await page
    .locator("#sectors")
    .getByRole("link", { name: words.sectors.home.action })
    .nth(1)
    .click();
  await expect(page).toHaveURL(new RegExp(`/${locale}/industries/telecom$`));
  await expectTop(page);
  await expect(page.locator("#problems h3")).toHaveCount(
    words.sectors.telecom.problems.items.length,
  );
});

test("opens the next hub's page at its top too", async ({ page, locale }) => {
  await page.goto(`/${locale}/features/tests`);
  await page.locator(`#others a[href='/${locale}/features/folio']`).click();
  await expect(page).toHaveURL(/folio$/);
  await expectTop(page);
});

test("leads to the first page from the logo, at its top", async ({ page, locale, words }) => {
  const logo = page.getByRole("banner").getByRole("link", { name: words.shell.nav.home });
  for (const place of ["/features/tests", "", "#plans"]) {
    await page.goto(`/${locale}${place}`);
    await page.locator("footer").scrollIntoViewIfNeeded();
    await logo.click();
    await expect(page).toHaveURL(new RegExp(`/${locale}$`));
    await expectTop(page);
    await expect(page.locator("h1")).toHaveText(words.opening.title);
  }
});

test("opens the menu with the keyboard and closes it with Escape", async ({
  page,
  locale,
  words,
  isMobile,
}) => {
  test.skip(isMobile, "A phone shows the pages in its folded menu");
  await page.goto(`/${locale}`);
  const button = page.getByRole("button", { name: words.shell.nav.features, exact: true });
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(page.locator("header a[href$='/features/projects']")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute("aria-expanded", "false");
});

test("keeps one question open at a time", async ({ page, locale }) => {
  await page.goto(`/${locale}`);
  const questions = page.locator("details");
  await questions.nth(2).locator("summary").click();
  await expect(page.locator("details[open]")).toHaveCount(1);
  await expect(questions.nth(2)).toHaveAttribute("open", "");
});
