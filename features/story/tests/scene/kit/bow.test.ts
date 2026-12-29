import { Bow } from "@/features/story/scene/kit/bow";

const shape = { radius: 2, thick: 0.1, from: 0, share: 0.25 } as const;

it("runs clockwise from the top, and the other way for Arabic", () => {
  const end = new Bow({ ...shape, lead: 1 }).pointAt(1);
  expect([end.x, end.y].map(Math.round)).toEqual([2, 0]);
  expect(Math.round(new Bow({ ...shape, lead: -1 }).pointAt(1).x)).toBe(-2);
});

it("shows as much of itself as asked and says where that ends", () => {
  const bow = new Bow({ ...shape, lead: 1 });
  expect(bow.showTo(0.5)).toEqual(bow.pointAt(0.5));
  const { count } = bow.geometry.drawRange;
  bow.showTo(1);
  expect(bow.geometry.drawRange.count).toBe(count * 2);
});
