import { lineageOf, linkPath } from "../../../src/base/product-window/places";
import { cards } from "./example";

const places = Object.values(cards);

it("follows a card up to its theme and down to all that hangs from it", () => {
  expect([...lineageOf(places, "okr")]).toEqual(["okr", "theme"]);
  expect([...lineageOf(places, "theme")].toSorted()).toEqual(["okr", "project", "theme"]);
});

it("draws a line from the middle of one card to the middle of the other", () => {
  expect(linkPath(0, 0)).toMatch(/^M1 0.*1 0\.75V1$/);
  expect(linkPath(1, 4)).toMatch(/^M2 0.*5 0\.75V1$/);
});
