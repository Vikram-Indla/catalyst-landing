import { menuIcons } from "@/features/opening/logic/menu";
import { messagesFor } from "@/shared/i18n/messages";

it.each(["en", "ar"] as const)("has an icon for every page of the menu (%s)", (locale) => {
  const { areas } = messagesFor(locale).opening.screen;
  expect(menuIcons.map(({ length }) => length)).toEqual(areas.map(({ pages }) => pages.length));
});
