import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";

import { HomeLink } from "../../../src/base/brand/home-link.client";

it.each([
  ["/", 1],
  ["/en", 0],
])("goes up by itself only on the page it leads to (%s)", (href, times) => {
  const scroll = vi.spyOn(window, "scrollTo");
  scroll.mockClear();
  render(
    <HomeLink href={href} label="Home">
      Catalyst
    </HomeLink>,
  );
  const link = screen.getByRole("link", { name: "Home" });
  link.addEventListener("click", (event) => {
    event.preventDefault();
  });
  fireEvent.click(link);
  expect(scroll).toHaveBeenCalledTimes(times);
  scroll.mockRestore();
});
