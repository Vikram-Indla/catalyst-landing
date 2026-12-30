import { screen } from "@testing-library/react";

import { OthersSection } from "@/features/hubs/components/others-section";
import { show } from "@/shared/tests/fixtures/show";

it("leads to STRATA and to every other hub", () => {
  show(<OthersSection hub="tests" />, "ar");
  const places = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
  expect(places).toHaveLength(8);
  expect(places[0]).toBe("/ar");
  expect(places).toContain("/ar/features/folio");
  expect(places).not.toContain("/ar/features/tests");
});
