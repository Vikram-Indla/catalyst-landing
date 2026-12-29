import { render, screen } from "@testing-library/react";
import { createRef } from "react";

import { ResultNotice } from "@/features/request-access/components/request-form/result-notice";
import { messagesFor } from "@/shared/i18n/messages";

it.each([
  ["invalid", "alert", "Check the marked fields"],
  ["failed", "alert", "The request was not sent"],
  ["not-connected", "status", "nothing was sent"],
] as const)("explains %s", (outcome, role, words) => {
  render(
    <ResultNotice
      words={messagesFor("en")["request-access"]}
      ref={createRef<HTMLDivElement>()}
      outcome={outcome}
    />,
  );
  expect(screen.getByRole(role)).toHaveTextContent(words);
});

it("says nothing before there is something to say", () => {
  const { container } = render(
    <ResultNotice
      words={messagesFor("en")["request-access"]}
      ref={createRef<HTMLDivElement>()}
      outcome="idle"
    />,
  );
  expect(container).toBeEmptyDOMElement();
});
