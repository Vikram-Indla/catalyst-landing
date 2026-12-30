import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

import { useWords, WordsScope } from "@/features/story/scene/kit/words";
import { messagesFor } from "@/shared/i18n/messages";

function Reader() {
  return <p>{useWords().opening.goal.title}</p>;
}

it("hands the words down to the parts of the story", () => {
  const words = messagesFor("en");
  render(
    <WordsScope words={words}>
      <Reader />
    </WordsScope>,
  );
  expect(screen.getByText(words.opening.goal.title)).toBeVisible();
});

it("says so when a part stands without its words", () => {
  const quiet = vi.spyOn(console, "error").mockReturnValue(undefined);
  expect(() => render(<Reader />)).toThrow("needs its words");
  quiet.mockRestore();
});
