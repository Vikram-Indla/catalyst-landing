"use client";

import { type ReactNode, useId, useRef, useState } from "react";

import type { CardPlace } from "./content";
import styles from "./map.module.css";
import { MapLinks } from "./map-links";
import { MapSpot } from "./map-spot";
import { OpenPanel } from "./open-panel";
import { lineageOf } from "./places";

interface StrategyMapProps {
  readonly label: string;
  readonly start: string;
  readonly close: string;
  readonly cards: readonly (CardPlace & { readonly face: ReactNode; readonly panel: ReactNode })[];
}

/**
 * The strategy map, to touch: a mouse over a card lights its line from the theme down, and choosing a card opens its side
 * panel, as in the product. The line of `start` is lit until then. The cards are one choice, so the arrow keys go
 * through them.
 */
export function StrategyMap({ label, start, close, cards }: StrategyMapProps) {
  const [chosen, setChosen] = useState<string>();
  const [over, setOver] = useState<string>();
  const group = useId();
  const plane = useRef<HTMLDivElement>(null);
  const panel = cards.find(({ id }) => id === chosen)?.panel;
  const shut = () => {
    plane.current?.querySelector<HTMLInputElement>("input:checked")?.focus();
    setChosen(undefined);
  };
  const lit = lineageOf(cards, over ?? chosen ?? start);
  return (
    <div className={styles.root}>
      <div className={styles.frame}>
        <div ref={plane} className={styles.plane} role="radiogroup" aria-label={label}>
          <MapLinks places={cards} lit={lit} />
          {cards.map((card) => (
            <MapSpot
              key={card.id}
              place={card}
              group={group}
              isChosen={chosen === card.id}
              isDim={over !== undefined && !lit.has(card.id)}
              onChoose={setChosen}
              onOver={setOver}
            >
              {card.face}
            </MapSpot>
          ))}
        </div>
      </div>
      <div aria-live="polite" className={styles.side}>
        {panel === undefined ? null : (
          <OpenPanel key={chosen} close={close} onClose={shut}>
            {panel}
          </OpenPanel>
        )}
      </div>
    </div>
  );
}
