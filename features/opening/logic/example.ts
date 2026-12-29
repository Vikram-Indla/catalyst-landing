import type { ProductCard } from "@catalyst/design-system";

type ExampleCard = Pick<
  ProductCard,
  "kind" | "column" | "under" | "perspective" | "isFollowed" | "status" | "bar" | "isCalm"
>;

/** The first figure, the latest and the target of the goal that the story below follows. It is an example. */
export const example = { person: "SA", first: 30, latest: 17, target: 10 } as const;

const reached = (share: number, tone: "good" | "risk") => [
  { share, tone },
  { share: 1 - share, tone: "rest" as const },
];

/** How the cards of the example map stand, in the order of their words. */
export const cards: readonly ExampleCard[] = [
  {
    kind: "theme",
    column: 6,
    perspective: "customer",
    isFollowed: true,
    status: "risk",
    bar: [
      { share: 0.5, tone: "good" },
      { share: 0.5, tone: "off" },
    ],
    isCalm: false,
  },
  {
    kind: "okr",
    column: 3,
    under: 6,
    perspective: "customer",
    isFollowed: true,
    status: "good",
    bar: [
      { share: 0.6, tone: "good" },
      { share: 0.4, tone: "good" },
    ],
    isCalm: true,
  },
  {
    kind: "keyResult",
    column: 1,
    under: 3,
    perspective: "customer",
    isFollowed: true,
    status: "good",
    bar: reached(0.65, "good"),
    isCalm: true,
  },
  {
    kind: "keyResult",
    column: 5,
    under: 3,
    perspective: "customer",
    isFollowed: false,
    status: "good",
    bar: reached(0.63, "good"),
    isCalm: true,
  },
  {
    kind: "okr",
    column: 9,
    under: 6,
    perspective: "customer",
    isFollowed: false,
    status: "risk",
    bar: [{ share: 1, tone: "risk" }],
    isCalm: false,
  },
  {
    kind: "keyResult",
    column: 9,
    under: 9,
    perspective: "customer",
    isFollowed: false,
    status: "risk",
    bar: reached(0.4, "risk"),
    isCalm: true,
  },
  {
    kind: "theme",
    column: 13,
    perspective: "financial",
    isFollowed: false,
    status: "good",
    bar: [{ share: 1, tone: "good" }],
    isCalm: true,
  },
  {
    kind: "okr",
    column: 13,
    under: 13,
    perspective: "financial",
    isFollowed: false,
    status: "good",
    bar: [{ share: 1, tone: "good" }],
    isCalm: true,
  },
];
