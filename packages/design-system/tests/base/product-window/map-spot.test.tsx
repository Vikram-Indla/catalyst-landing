import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { MapSpot } from "../../../src/base/product-window/map-spot";
import { cards } from "./example";

it("says when its card is chosen and when the mouse comes and goes", async () => {
  const [onChoose, onOver] = [vi.fn(), vi.fn()];
  render(
    <MapSpot
      place={cards.okr}
      group="map"
      isChosen={false}
      isDim
      onChoose={onChoose}
      onOver={onOver}
    >
      Answer
    </MapSpot>,
  );
  const spot = screen.getByText("Answer");
  expect(spot).toHaveAttribute("data-row", "2");
  expect(spot).toHaveAttribute("data-dim", "true");
  await userEvent.click(screen.getByRole("radio", { name: "Answer" }));
  expect(onChoose).toHaveBeenCalledWith("okr");
  fireEvent.pointerLeave(spot);
  expect(onOver).toHaveBeenLastCalledWith(undefined);
});
