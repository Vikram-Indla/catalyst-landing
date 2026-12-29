import { ProductWindow } from "@catalyst/design-system";
import { useMessages } from "next-intl";

import { nth } from "@/shared/functions/list/list";
import { directionOf, type Locale } from "@/shared/i18n/locale";

import { codeOf, example } from "../../logic/example";

interface ProductScreenProps {
  readonly locale: Locale;
}

/** The product open on the goal that the story below follows. */
export function ProductScreen({ locale }: ProductScreenProps) {
  const { screen, goal } = useMessages().opening;
  const done = example.states.filter((state) => state === "done").length;
  return (
    <ProductWindow
      dir={directionOf(locale)}
      content={{
        ...screen,
        person: example.person,
        title: goal.title,
        facts: [
          { name: screen.owner, value: screen.ownerName },
          { name: screen.due, value: screen.dueDate },
        ],
        figures: [
          { name: screen.start, value: nth(example.actual, 0) },
          { name: screen.now, value: nth(example.actual, example.actual.length - 1) },
          { name: screen.target, value: example.target },
        ],
        legend: { actual: screen.actual, plan: screen.plan },
        trend: { months: screen.months, actual: example.actual, target: example.target },
        progress: { label: screen.done, share: done / example.states.length },
        pieces: goal.work.map((name, index) => {
          const state = nth(example.states, index);
          return {
            code: codeOf(index),
            name,
            state,
            stateName: screen.states[state],
            owner: nth(example.owners, index),
          };
        }),
      }}
    />
  );
}
