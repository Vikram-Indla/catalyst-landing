import { render, screen } from "@testing-library/react";

import { LanguageLink } from "../../../src/base/language-link";

it("leads to the other language and is read in that language", () => {
  render(
    <LanguageLink href="/ar" lang="ar" label="اعرض الصفحة بالعربية">
      العربية
    </LanguageLink>,
  );
  const link = screen.getByRole("link", { name: "اعرض الصفحة بالعربية" });
  expect(link).toHaveAttribute("href", "/ar");
  expect(link).toHaveAttribute("lang", "ar");
});
