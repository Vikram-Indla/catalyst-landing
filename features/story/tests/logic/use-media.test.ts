import { act, renderHook } from "@testing-library/react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { useMedia } from "@/features/story/logic/use-media";
import { matchOnly } from "@/shared/tests/fixtures/show";

it("follows the screen and stops when it is done", () => {
  const media = matchOnly("767px");
  const { result, unmount } = renderHook(() => useMedia("(max-width: 767px)"));
  expect(result.current).toBe(true);
  act(media.turnOff);
  expect(result.current).toBe(false);
  unmount();
  expect(media.listeners.size).toBe(0);
  media.restore();
});

it("answers no on the server", () => {
  function Answer() {
    return useMedia("(max-width: 767px)") ? "yes" : "no";
  }
  expect(renderToStaticMarkup(createElement(Answer))).toBe("no");
});
