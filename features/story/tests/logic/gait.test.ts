import { askFor, paceAt, type Walk, walkOn } from "@/features/story/logic/gait";

const frame = 1 / 60;

function walkFor(start: Walk, seconds: number): Walk {
  let walk = start;
  for (let passed = 0; passed < seconds; passed += frame) walk = walkOn(walk, frame);
  return walk;
}

it("is slower while a whole picture is shown than between two", () => {
  expect(paceAt(2.68)).toBeLessThan(paceAt(2.1) / 2);
  expect(paceAt(2.68)).toBeCloseTo(paceAt(4.68));
});

it("takes more than two seconds over a step, however hard the visitor scrolls", () => {
  for (const way of [1, -1]) {
    let walk: Walk = { place: 3, goal: 3, speed: 0 };
    for (let passed = 0; passed < 2; passed += frame)
      walk = walkOn(askFor(walk, way * 9, 0.25), frame);
    expect(Math.abs(walk.place - 3)).toBeLessThan(1);
    expect(Math.abs(walk.place - 3)).toBeGreaterThan(0.4);
  }
});

it("settles on its goal and stands still there", () => {
  expect(walkFor({ place: 1, goal: 1.1, speed: 0 }, 3)).toEqual({
    place: 1.1,
    goal: 1.1,
    speed: 0,
  });
});

it("turns round at once when the visitor does", () => {
  const ahead = askFor({ place: 2, goal: 2, speed: 0 }, 5, 0.25);
  expect(ahead.goal).toBe(2.25);
  expect(askFor(ahead, -0.1, 0.25).goal).toBeCloseTo(1.9);
});

it("is as quick when the computer draws seldom", () => {
  const start = { place: 1, goal: 5, speed: 0 };
  let seldom: Walk = start;
  for (let n = 0; n < 10; n += 1) seldom = walkOn(seldom, 0.2);
  expect(seldom.place).toBeCloseTo(walkFor(start, 2).place, 1);
  expect(walkOn(start, 60)).toEqual(walkOn(start, 0.25));
});
