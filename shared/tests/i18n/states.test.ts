import { statesAt } from "@/shared/i18n/states";

it("speaks the language of the address", () => {
  expect(statesAt("/ar").locale).toBe("ar");
  expect(statesAt("/ar/nothing").states.retry).toBe("حاول مجدداً");
  expect(statesAt("/arrange").locale).toBe("en");
  expect(statesAt("/en").states.retry).toBe("Try again");
});
