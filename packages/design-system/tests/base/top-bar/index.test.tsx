import { render, screen } from "@testing-library/react";

import { TopBar } from "../../../src/base/top-bar";

it("holds the brand, the places, the tools and one action", () => {
  render(
    <TopBar
      label="Page"
      openLabel="Open menu"
      closeLabel="Close menu"
      menus={[
        {
          label: "Features",
          places: [
            {
              href: "/en/features/tests",
              name: "Tests",
              line: "Know what works",
              icon: "flask",
              tone: "teal",
              isHere: false,
            },
          ],
        },
      ]}
      links={[{ href: "#plans", label: "Plans" }]}
      signIn={{ href: "/sign-in", label: "Sign in" }}
      brand="Catalyst"
      tools="Tools"
      action="Request access"
    />,
  );
  const banner = screen.getByRole("banner");
  for (const words of ["Catalyst", "Plans", "Tools", "Request access"])
    expect(banner).toHaveTextContent(words);
  expect(screen.getAllByRole("link", { name: "Sign in" })).toHaveLength(2);
});
