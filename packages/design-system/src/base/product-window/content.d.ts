import type { ScreenIconName } from "../icon/screen-glyphs";

/** What a card on the strategy map stands for. */
export type CardKind = "theme" | "okr" | "kpi" | "project" | "dependency" | "benefit" | "risk";

/** Where a card stands against its plan. */
export type CardStatus = "good" | "risk" | "off";

/** Where a card stands on the map: its row, its first eighth of the width, and the card above it. */
export interface CardPlace {
  readonly id: string;
  readonly row: number;
  readonly column: number;
  readonly under?: string | undefined;
  readonly isFollowed: boolean;
}

/** Work that a card leads to. */
export interface CardLink {
  readonly icon: ScreenIconName;
  readonly name: string;
  readonly note: string;
}

/** One card of the strategy map, and what its panel says when it is chosen. */
export interface MapCardContent extends CardPlace {
  readonly kind: CardKind;
  readonly kindName: string;
  readonly name: string;
  readonly status: CardStatus;
  readonly statusName: string;
  readonly figure: string;
  readonly unit: string;
  readonly text: string;
  readonly links: readonly CardLink[];
}

/** An area of the hub's menu and the pages in it. */
export interface MenuArea {
  readonly name: string;
  readonly pages: readonly { readonly name: string; readonly icon: ScreenIconName }[];
}

/** Everything the product screen says. */
export interface WindowContent {
  readonly label: string;
  readonly search: string;
  readonly create: string;
  readonly person: string;
  readonly hub: string;
  readonly areas: readonly MenuArea[];
  readonly current: string;
  readonly state: string;
  readonly views: readonly string[];
  readonly cycle: string;
  readonly filter: string;
  readonly map: {
    readonly label: string;
    readonly behind: string;
    readonly close: string;
    readonly start: string;
    readonly cards: readonly MapCardContent[];
  };
}
