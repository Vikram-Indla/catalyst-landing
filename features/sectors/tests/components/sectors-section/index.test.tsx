import { screen, within } from "@testing-library/react";

import { SectorsSection } from "@/features/sectors/components/sectors-section";
import { show } from "@/shared/tests/fixtures/show";

it("names what each kind of organisation knows, and leads to its page", () => {
  show(<SectorsSection />, "ar");
  const section = screen.getByRole("region");
  for (const sector of ["government", "telecom", "banking"])
    expect(section.querySelectorAll(`a[href='/ar/industries/${sector}']`)).toHaveLength(2);
  expect(within(section).getAllByRole("list")).toHaveLength(4);
});
