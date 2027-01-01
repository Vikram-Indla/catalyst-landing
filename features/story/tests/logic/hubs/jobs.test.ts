import { evenTime } from "@/features/story/logic/hubs/even-time";
import { doingAt, jobs, placeAt } from "@/features/story/logic/hubs/jobs";
import { messagesFor } from "@/shared/i18n/messages";

const all = Object.values(jobs).flat();
const stepOf = (at: number) => evenTime.stepAt(at);

it("helps only in the steps whose words name the AI", () => {
  const { hubs } = messagesFor("en");
  for (const [hub, { steps }] of Object.entries(hubs).filter(
    (entry): entry is [keyof typeof jobs, (typeof hubs)["projects"]] => entry[0] in jobs,
  ))
    for (const { stops } of jobs[hub])
      expect(steps[stepOf(stops[0]?.[0] ?? -1)]?.body).toMatch(/\bAI\b/);
});

it("is there, still and glad, while the words of its step are read", () => {
  for (const job of all) {
    const rest = evenTime.restOf(stepOf(job.stops[0]?.[0] ?? 0));
    expect(placeAt(job, rest).size).toBeCloseTo(job.size);
    expect(doingAt(job, rest).glad).toBeGreaterThan(0.5);
  }
});

it("is away before its step and after it", () => {
  for (const job of all) {
    expect(placeAt(job, 0.9).size).toBe(0);
    expect(placeAt(job, 7.2).size).toBe(0);
  }
});
