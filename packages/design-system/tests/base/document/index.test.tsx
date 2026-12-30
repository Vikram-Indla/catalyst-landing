import { renderToStaticMarkup } from "react-dom/server";

import { Document } from "../../../src/base/document";
import { themeScript } from "../../../src/base/document/theme-script";

it("sets the language, the direction and the theme before anything shows", () => {
  const page = renderToStaticMarkup(
    <Document lang="ar" dir="rtl" fontClassName="fonts">
      Words
    </Document>,
  );
  expect(page).toContain('lang="ar"');
  expect(page).toContain('dir="rtl"');
  expect(page).toContain('class="fonts"');
  expect(page).toContain('data-scroll-behavior="smooth"');
  expect(page.indexOf(themeScript)).toBeGreaterThan(0);
  expect(page.indexOf(themeScript)).toBeLessThan(page.indexOf("Words"));
});
