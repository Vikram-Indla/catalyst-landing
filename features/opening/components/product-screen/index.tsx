import { ProductWindow } from "@catalyst/design-system";
import { useMessages } from "next-intl";

import { nth } from "@/shared/functions/list/list";

import { cards, example } from "../../logic/example";

/** The product open on its Command Centre, with the goal that the story below follows on the map. */
export function ProductScreen() {
  const { kinds, statuses, calm, map, cards: words, ...screen } = useMessages().opening.screen;
  return (
    <ProductWindow
      content={{
        ...screen,
        person: example.person,
        map: {
          ...map,
          cards: cards.map((card, index) => {
            const { name, owner, beside, expected, summary, next } = nth(words, index);
            return {
              ...card,
              kindName: kinds[card.kind],
              name,
              state: owner === undefined ? undefined : screen.state,
              owner,
              statusName: statuses[card.status],
              beside,
              expected,
              summary,
              next: next ?? calm,
            };
          }),
        },
      }}
    />
  );
}
