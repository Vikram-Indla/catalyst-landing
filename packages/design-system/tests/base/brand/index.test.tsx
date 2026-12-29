import { render, screen } from "@testing-library/react";

import { Brand } from "../../../src/base/brand";

it("is one link to the first screen, with the name beside the mark", () => {
  render(<Brand name="Catalyst" href="/en" label="Catalyst, home" />);
  const link = screen.getByRole("link", { name: "Catalyst, home" });
  expect(link).toHaveAttribute("href", "/en");
  expect(link).toHaveTextContent("Catalyst");
});
