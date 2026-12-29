import { render } from "@testing-library/react";
import { vi } from "vitest";

import { SettingScope, useSetting } from "@/features/story/scene/kit/setting";
import { messagesFor } from "@/shared/i18n/messages";

function Reader() {
  const { lead, start, end } = useSetting();
  return `${lead} ${start} ${end}`;
}

it.each([
  [false, "1 left right"],
  [true, "-1 right left"],
])("turns the scene with the page (right to left: %s)", (isRtl, words) => {
  const { container } = render(
    <SettingScope words={messagesFor("en")} isRtl={isRtl} isNarrow={false}>
      <Reader />
    </SettingScope>,
  );
  expect(container).toHaveTextContent(words);
});

it("says so when a part stands outside the scene", () => {
  const quiet = vi.spyOn(console, "error").mockReturnValue(undefined);
  expect(() => render(<Reader />)).toThrow("needs its setting");
  quiet.mockRestore();
});
