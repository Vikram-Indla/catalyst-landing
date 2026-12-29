/** What a card on the strategy map stands for. */
export type CardKind = "theme" | "okr" | "keyResult";

/** Where a card stands against its plan. */
export type CardStatus = "good" | "risk";

/** The colour of a part of a bar. */
export type BarTone = CardStatus | "off" | "rest";

/** One card of the strategy map. `column` and `under` count in sixteenths of the map's width. */
export interface MapCardContent {
  readonly kind: CardKind;
  readonly kindName: string;
  readonly column: number;
  readonly under?: number | undefined;
  readonly perspective: "customer" | "financial";
  readonly isFollowed: boolean;
  readonly name: string;
  readonly state?: string | undefined;
  readonly owner?: string | undefined;
  readonly status: CardStatus;
  readonly statusName: string;
  readonly beside?: string | undefined;
  readonly expected?: string | undefined;
  readonly bar: readonly { readonly share: number; readonly tone: BarTone }[];
  readonly summary: string;
  readonly next: string;
  readonly isCalm: boolean;
}

/** The strategy map: its cards, and the words around them. */
export interface MapContent {
  readonly cards: readonly MapCardContent[];
  readonly overview: string;
  readonly zoom: string;
  readonly legend: {
    readonly customer: string;
    readonly financial: string;
    readonly link: string;
  };
}

/** Everything the product screen says. */
export interface WindowContent {
  readonly label: string;
  readonly search: string;
  readonly create: string;
  readonly person: string;
  readonly hub: string;
  readonly areas: readonly string[];
  readonly menu: readonly string[];
  readonly current: string;
  readonly state: string;
  readonly views: readonly string[];
  readonly cycle: string;
  readonly filter: string;
  readonly map: MapContent;
}
