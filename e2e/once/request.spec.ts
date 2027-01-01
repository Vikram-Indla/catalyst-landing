import { expect, test } from "../fixtures/landing";

test("explains what is missing and goes there", async ({ page, locale, words }) => {
  const form = words["request-access"];
  await page.goto(`/${locale}#request`);
  await page.getByRole("button", { name: form.submit }).click();
  await expect(page.locator("form").getByRole("radio").first()).toBeFocused();
  await expect(page.getByText(form.errors.summary)).toBeVisible();
  await expect(page.getByText(form.errors.emailMissing)).toBeVisible();
});

test("does not say a request was sent while it is not connected", async ({
  page,
  locale,
  words,
}) => {
  const form = words["request-access"];
  const posts: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET") posts.push(request.url());
  });
  await page.goto(`/${locale}#request`);
  await page.locator("form").getByRole("radio").first().check();
  await page.getByLabel(form.fields.organisationName.label).fill("Northwind Authority");
  await page.getByLabel(form.fields.organisationEmail.label).fill("lead@northwind.example");
  await page.getByRole("button", { name: form.submit }).click();
  await expect(page.getByText(form.notConnected.body)).toBeVisible();
  await expect(page.getByText(form.success.title)).toHaveCount(0);
  expect(posts).toEqual([]);
});
