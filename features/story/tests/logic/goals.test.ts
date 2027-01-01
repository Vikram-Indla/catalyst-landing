import { cableDoneAt, daysLate, goalNow, goals, spunAt } from "@/features/story/logic/goals";
import { strataTime } from "@/features/story/logic/steps";
import { nth } from "@/shared/functions/list/list";
import { messagesFor } from "@/shared/i18n/messages";

const at = (step: number) => strataTime.restOf(step);

it("has words for every promise", () => {
  expect(messagesFor("ar").story.scene.goals).toHaveLength(goals.length);
});

it("turns from the licence to the cable, to the bank, and back to the licence", () => {
  expect([2, 5, 8, 16].map((step) => goalNow(at(step)))).toEqual([0, 1, 2, 0]);
  expect([2, 5, 8, 16].map((step) => spunAt(at(step)))).toEqual([0, 1, 2, 3]);
});

it("shows the cable late once the projects share a calendar, and done after the fix", () => {
  const cable = nth(goals, 1);
  expect([cable.standing(at(3)), cable.standing(at(5)), cable.standing(at(6))]).toEqual([
    "good",
    "off",
    "good",
  ]);
  expect([cable.figure(at(3)), cable.figure(at(5))]).toEqual([0, daysLate]);
  expect([cableDoneAt(at(6)), cableDoneAt(at(8))]).toEqual([1, 0]);
});

it("brings the licence from off track to its target", () => {
  const licence = nth(goals, 0);
  expect([licence.standing(at(2)), licence.standing(at(9)), licence.standing(at(16))]).toEqual([
    "off",
    "risk",
    "good",
  ]);
  expect(nth(goals, 2).standing(at(8))).toBe("risk");
  expect(nth(goals, 2).figure(at(8))).toBe(72);
});
