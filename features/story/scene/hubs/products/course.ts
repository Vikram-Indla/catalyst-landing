interface RoadPlace {
  readonly x: number;
  readonly y: number;
  readonly card: number;
}

const gap = 1.2;

/** How high the road runs at a point across the scene. */
export function heightAt(x: number): number {
  return Math.sin(x * 1.1) * 0.32 - 0.1;
}

/** One of the road's five places: the point on the road, and the height of the card beside it. */
export function roadAt(place: number): RoadPlace {
  const x = (place - 2) * gap;
  const y = heightAt(x);
  return { x, y, card: y + (place % 2 === 0 ? 1.2 : -1.35) };
}
