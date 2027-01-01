import { askFor, type Walk, walkOn } from "./gait";

interface Ask {
  readonly steps: number;
  readonly reach: number;
}

const arrow = 0.1;
const reach = 0.25;
const typing = "input, textarea, select, [contenteditable]";
const pressing = "a, button, summary";

function askOfWheel({ deltaY, deltaMode }: WheelEvent, step: number): Ask {
  const unit = [1, 40, window.innerHeight][deltaMode] ?? 1;
  return { steps: (deltaY * unit) / step, reach };
}

function askOfKey({ key, shiftKey, target }: KeyboardEvent): Ask | undefined {
  const isOn = (kinds: string) => target instanceof Element && target.closest(kinds) !== null;
  if (isOn(typing) || (key === " " && isOn(pressing))) return undefined;
  const asks: Readonly<Record<string, Ask>> = {
    ArrowDown: { steps: arrow, reach },
    ArrowUp: { steps: -arrow, reach },
    PageDown: { steps: 1, reach: 1 },
    PageUp: { steps: -1, reach: 1 },
    " ": { steps: shiftKey ? -1 : 1, reach: 1 },
  };
  return asks[key];
}

class Stroll {
  private walk: Walk | undefined;
  private frame = 0;
  private last = 0;

  constructor(
    private readonly section: HTMLElement,
    private readonly steps: number,
  ) {}

  sizes() {
    const { top, height } = this.section.getBoundingClientRect();
    const room = height - window.innerHeight;
    return { room, top: top + window.scrollY, step: room / this.steps };
  }

  take(event: Event, { steps, reach: ahead }: Ask): void {
    const { room, top, step } = this.sizes();
    const through = window.scrollY - top;
    const isLeaving = steps > 0 ? through > room - 1 : through < 1;
    if (steps === 0 || through < 0 || through > room || isLeaving) return;
    event.preventDefault();
    const here = this.walk ?? { place: through / step, goal: through / step, speed: 0 };
    const asked = askFor(here, steps, ahead);
    const isResting = this.walk === undefined;
    this.walk = { ...asked, goal: Math.max(0, Math.min(this.steps, asked.goal)) };
    if (!isResting) return;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.go);
  }

  private readonly go = (now: number) => {
    const { top, step } = this.sizes();
    const { walk } = this;
    this.walk = undefined;
    if (walk === undefined || Math.abs(window.scrollY - top - walk.place * step) > 3) return;
    const next = walkOn(walk, Math.max(0, now - this.last) / 1000);
    this.last = now;
    window.scrollTo({ top: top + next.place * step, behavior: "instant" });
    if (next.speed === 0 && next.place === next.goal) return;
    this.walk = next;
    this.frame = requestAnimationFrame(this.go);
  };

  stop(): void {
    cancelAnimationFrame(this.frame);
    this.walk = undefined;
  }
}

/**
 * Gives the story its own pace: while it fills the view, the wheel and the keys say which way to go, and it goes there
 * unhurried. Touch, the scrollbar and everything around the story scroll as ever. Returns what stops it.
 */
export function paceScroll(section: HTMLElement, steps: number): () => void {
  const stroll = new Stroll(section, steps);
  const onWheel = (event: WheelEvent) => {
    if (!event.ctrlKey) stroll.take(event, askOfWheel(event, stroll.sizes().step));
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) return;
    const ask = askOfKey(event);
    if (ask !== undefined) stroll.take(event, ask);
  };
  section.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("keydown", onKey);
  return () => {
    stroll.stop();
    section.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onKey);
  };
}
