import { fireEvent, render, screen } from "@testing-library/react";

import { Tilt } from "../../../src/base/product-window/tilt.client";

function lean(pointerType: string) {
  render(<Tilt>Window</Tilt>);
  const space = screen.getByText("Window");
  space.getBoundingClientRect = () => new DOMRect(0, 0, 200, 100);
  fireEvent.pointerMove(space, { pointerType, clientX: 200, clientY: 0 });
  return space;
}

it("leans towards the mouse and settles when it leaves", () => {
  const space = lean("mouse");
  expect(space.style.getPropertyValue("--c1-page-lean-x")).toBe("0.5");
  expect(space.style.getPropertyValue("--c1-page-lean-y")).toBe("-0.5");
  fireEvent.pointerLeave(space);
  expect(space.style.getPropertyValue("--c1-page-lean-x")).toBe("0");
});

it("stays still under a finger", () => {
  expect(lean("touch").style.getPropertyValue("--c1-page-lean-x")).toBe("");
});
