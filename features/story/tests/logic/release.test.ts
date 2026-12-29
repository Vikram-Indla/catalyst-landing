import { deckX, gateOpen, releaseShare } from "@/features/story/logic/release";
import { restOf } from "@/features/story/logic/steps";

const gates = [0, 1, 2];

it("waits at three closed gates, then opens them one after the other", () => {
  expect(gates.map((gate) => gateOpen(gate, restOf(8)))).toEqual([0, 0, 0]);
  expect(gateOpen(0, 6.55)).toBeGreaterThan(gateOpen(1, 6.55));
  expect(gates.map((gate) => gateOpen(gate, restOf(9)))).toEqual([1, 1, 1]);
});

it("never carries the pieces through a gate that is closed", () => {
  gates.forEach((gate) => {
    for (let t = 6; t < 7; t += 0.01)
      if (gateOpen(gate, t) < 0.4) expect(deckX(t)).toBeLessThan((gate - 1) * 2.16 + 0.4);
  });
  expect(releaseShare(restOf(9))).toBe(1);
});
