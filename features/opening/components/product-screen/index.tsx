import { ProductWindow } from "@catalyst/design-system";
import { useMessages } from "next-intl";

import { nth } from "@/shared/functions/list/list";

import { cards, example } from "../../logic/example";
import { menuIcons } from "../../logic/menu";

/** The product open on its strategy map, each card a problem that large organisations know, with what is behind it. */
export function ProductScreen() {
  const { kinds, statuses, map, areas, cards: words, ...screen } = useMessages().opening.screen;
  return (
    <ProductWindow
      content={{
        ...screen,
        person: example.person,
        areas: areas.map(({ name, pages }, area) => ({
          name,
          pages: pages.map((page, index) => ({
            name: page,
            icon: nth(nth(menuIcons, area), index),
          })),
        })),
        map: {
          ...map,
          start: example.start,
          cards: cards.map(({ icons, ...card }, index) => {
            const { links, ...said } = nth(words, index);
            return {
              ...card,
              ...said,
              kindName: kinds[card.kind],
              statusName: statuses[card.status],
              links: links.map((link, place) => ({ ...link, icon: nth(icons, place) })),
            };
          }),
        },
      }}
    />
  );
}
