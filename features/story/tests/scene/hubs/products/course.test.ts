import { heightAt, roadAt } from "@/features/story/scene/hubs/products/course";

it("puts each place on the road, with its card above or below in turn", () => {
  for (const place of [0, 1, 2, 3, 4]) {
    const { x, y, card } = roadAt(place);
    expect(y).toBe(heightAt(x));
    expect(card > y).toBe(place % 2 === 0);
  }
});
