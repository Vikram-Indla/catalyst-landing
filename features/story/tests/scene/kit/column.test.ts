import { Column } from "@/features/story/scene/kit/column";
import { range } from "@/shared/functions/list/list";

function heights(column: Column): readonly number[] {
  const position = column.geometry.getAttribute("position");
  return range(position.count).map((index) => position.getY(index));
}

it("grows from its foot and keeps its round top", () => {
  const column = new Column(0.5, 0.36);
  column.stretchTo(3);
  const [small, tall] = [heights(column), Math.max(...heights(column))];
  expect(Math.min(...small)).toBeCloseTo(0);
  expect(tall).toBeCloseTo(3);
  const corner = small.filter((y) => y > 0.1 && y < 2.9);
  expect(corner).toHaveLength(0);
});

it("lies flat before it has grown, and is drawn again only when it changes", () => {
  const column = new Column(0.5, 0.36);
  column.stretchTo(0.03);
  expect(Math.max(...heights(column))).toBeCloseTo(0.03);
  const position = column.geometry.getAttribute("position");
  const before = "version" in position ? position.version : 0;
  column.stretchTo(0.03);
  expect("version" in position ? position.version : 0).toBe(before);
});
