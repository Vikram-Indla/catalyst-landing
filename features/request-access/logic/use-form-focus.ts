import { type RefObject, useEffect, useRef } from "react";

import type { FormState } from "./use-request-form";

type Input = RefObject<HTMLInputElement | null>;

interface FormFocus {
  readonly kind: Input;
  readonly name: Input;
  readonly email: Input;
  readonly result: RefObject<HTMLDivElement | null>;
}

/** Takes the visitor to the first field with a problem, or to what became of the request. */
export function useFormFocus({ goTo }: Pick<FormState, "goTo">): FormFocus {
  const kind = useRef<HTMLInputElement>(null);
  const name = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (goTo === undefined) return;
    const places = { kind, name, email, result };
    places[goTo.place].current?.focus();
  }, [goTo]);
  return { kind, name, email, result };
}
