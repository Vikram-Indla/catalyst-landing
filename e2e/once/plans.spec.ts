import { expect, test } from "../fixtures/landing";

test("turns a plan over to what it holds, and back", async ({ page, locale, words }) => {
  await page.goto(`/${locale}#plans`);
  const plans = page.locator("#plans");
  const first = plans.getByRole("listitem").first();
  await first.getByRole("button", { name: words.plans.open }).click();
  const back = first.getByRole("button", { name: words.plans.close });
  await expect(back).toBeFocused();
  await expect(first.locator("[inert]")).toContainText(words.plans.open);
  await back.press("Enter");
  await expect(first.getByRole("button", { name: words.plans.open })).toBeFocused();
  await expect(first.locator("[inert]")).toContainText(words.plans.close);
});
