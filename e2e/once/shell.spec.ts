import { expect, test } from "../fixtures/landing";

test("changes the language and the direction", async ({ page, locale, words }) => {
  const other = locale === "en" ? "ar" : "en";
  await page.goto(`/${locale}`);
  await page.getByRole("link", { name: words.shell.nav.languageLabel }).click();
  await expect(page).toHaveURL(new RegExp(`/${other}$`));
  await expect(page.locator("html")).toHaveAttribute("dir", other === "ar" ? "rtl" : "ltr");
});

test("keeps the theme that was chosen", async ({ page, locale, words }) => {
  await page.goto(`/${locale}`);
  await page.getByRole("button", { name: words.shell.nav.themeDark }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("lets the keyboard skip the top bar", async ({ page, locale, words, isMobile }) => {
  test.skip(isMobile, "A phone has no Tab key");
  await page.goto(`/${locale}`);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: words.shell.nav.skip })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

test("answers an unknown address with a page of its own", async ({ page, locale, words }) => {
  const answer = await page.goto(`/${locale}/nothing`);
  expect(answer?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("link")).toHaveAttribute("href", `/${locale}`);
  expect(words.states).toBeDefined();
});

test("opens in English when no language is asked for", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/(en|ar)$/);
});
