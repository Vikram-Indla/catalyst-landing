import { render } from "@testing-library/react";

import { Page } from "../../../src/base/page";

it("holds the whole page in one box", () => {
  const { container } = render(
    <Page>
      <header>Bar</header>
      <footer>Foot</footer>
    </Page>,
  );
  expect(container.children).toHaveLength(1);
  expect(container).toHaveTextContent("BarFoot");
});
