interface Spring {
  readonly value: number;
  readonly speed: number;
}

const lag = 0.3;

/**
 * One step of a critically damped spring towards `target`: it picks up speed and slows down with the scroll and never
 * jerks. It is exact for any step, so a slow computer still arrives on time; the cap is for a tab that was away.
 */
export function springTo(target: number, { value, speed }: Spring, seconds: number): Spring {
  const step = Math.min(seconds, 0.25);
  const stiffness = 2 / lag;
  const gap = value - target;
  const push = (speed + stiffness * gap) * step;
  const fade = Math.exp(-stiffness * step);
  return { value: target + (gap + push) * fade, speed: (speed - stiffness * push) * fade };
}
