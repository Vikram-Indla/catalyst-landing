import { evenTime } from "@/features/story/logic/hubs/even-time";
import { doingAt, jobs, placeAt } from "@/features/story/logic/hubs/jobs";
import { messagesFor } from "@/shared/i18n/messages";

const all = Object.values(jobs).flat();
const stepOf = (at: number) => evenTime.stepAt(at);

it("does its work in a step whose words name the AI", () => {
  const { hubs } = messagesFor("en");
  for (const [hub, { steps }] of Object.entries(hubs).filter(
    (entry): entry is [keyof typeof jobs, (typeof hubs)["projects"]] => entry[0] in jobs,
  ))
    for (const { works } of jobs[hub]) expect(steps[stepOf(works[1])]?.body).toMatch(/\bAI\b/);
});

it("is there and glad while the words of that step are read", () => {
  for (const job of all) {
    const rest = evenTime.restOf(stepOf(job.works[1]));
    expect(placeAt(job, rest).size).toBeGreaterThan(0.5);
    expect(doingAt(job, rest).glad).toBeGreaterThan(0.5);
  }
});

it("never comes the same way twice", () => {
  const ways = all.map(({ stops }) => stops.map(([, x, y]) => `${String(x)},${String(y)}`).join());
  expect(new Set(ways).size).toBe(all.length);
  const waits = all.map(({ stops }) => Math.round(((stops[0]?.[0] ?? 0) % 1) * 100));
  expect(new Set(waits).size).toBeGreaterThan(all.length / 2);
});

it("is away before its way begins and after it ends", () => {
  for (const job of all) {
    expect(placeAt(job, 0.9).size).toBe(0);
    expect(placeAt(job, 7.2).size).toBe(0);
  }
});
