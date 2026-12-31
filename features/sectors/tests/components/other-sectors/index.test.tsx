import { screen } from "@testing-library/react";

import { OtherSectors } from "@/features/sectors/components/other-sectors";
import { show } from "@/shared/tests/fixtures/show";

it("leads to the other two sectors", () => {
  show(<OtherSectors sector="banking" />);
  expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
    "/en/industries/government",
    "/en/industries/telecom",
  ]);
});
