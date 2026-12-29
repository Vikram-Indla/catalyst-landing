import { vi } from "vitest";

import request from "@/shared/i18n/request";

const asked = vi.hoisted(() => ({ locale: "ar" }));
vi.mock("next/root-params", () => ({ locale: () => Promise.resolve(asked.locale) }));
vi.mock("next-intl/server", () => ({ getRequestConfig: (make: unknown) => make }));

const askWith = (locale: string) => {
  asked.locale = locale;
  return Promise.resolve(Reflect.apply(request, undefined, [{}]));
};

it("answers in the language of the address, and in English for one it does not know", async () => {
  await expect(askWith("ar")).resolves.toHaveProperty("locale", "ar");
  await expect(askWith("fr")).resolves.toHaveProperty("locale", "en");
});
