import {
  complaintsAt,
  days,
  launchAt,
  litAt,
  masts,
  onAirAt,
  sites,
  waits,
} from "@/features/story/logic/sectors/telecom";

it("shows the numbers the words speak of", () => {
  const waiting = masts.flatMap(({ wait }) => wait ?? []);
  expect(waits.map((_, group) => waiting.filter((each) => each.group === group).length)).toEqual([
    8, 5, 3,
  ]);
  expect((masts.length - waiting.length) * sites.each).toBe(sites.first);
  expect([0.68, 5.68].map(onAirAt)).toEqual([120, 200]);
  expect([4.1, 4.68].map(complaintsAt)).toEqual([42, 17]);
});

it("moves the launch to after the sites are ready", () => {
  expect(launchAt(3.24)).toBeLessThan(days.ready);
  expect(launchAt(3.9)).toBeGreaterThan(days.ready);
});

it("lights the masts that wait for a permit first", () => {
  expect(litAt({ group: 0, place: 0 }).permit).toBeLessThan(3);
  expect(litAt({ group: 1, place: 0 }).permit).toBe(Infinity);
});
