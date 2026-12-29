import { act, renderHook } from "@testing-library/react";
import { vi } from "vitest";

import type { SubmitResult } from "@/features/request-access/logic/adapter";
import { useRequestForm } from "@/features/request-access/logic/use-request-form";

const good = { kind: "individual", name: "Sara Ali", email: "sara@example.sa" } as const;

it("clears a field's message as soon as that field changes", async () => {
  const { result } = renderHook(() => useRequestForm(undefined));
  await act(() => result.current.submit());
  expect(result.current.outcome).toBe("invalid");
  expect(result.current.goTo).toEqual({ place: "kind" });
  act(() => {
    result.current.change({ kind: "individual" });
  });
  expect(result.current.errors.kind).toBeUndefined();
  expect(result.current.errors.email).toBe("emailMissing");
  expect(result.current.outcome).toBe("invalid");
  act(() => {
    result.current.change({ name: "Sara Ali", email: "sara@example.sa" });
  });
  expect(result.current.outcome).toBe("idle");
});

it("sends a good form once, however often it is pressed", async () => {
  const pending = Promise.withResolvers<SubmitResult>();
  const send = vi.fn(() => pending.promise);
  const { result } = renderHook(() => useRequestForm(send));
  act(() => {
    result.current.change(good);
  });
  act(() => void result.current.submit());
  expect(result.current.isBusy).toBe(true);
  await act(() => result.current.submit());
  await act(async () => {
    pending.resolve("sent");
    await pending.promise;
  });
  expect(send).toHaveBeenCalledOnce();
  expect(result.current.sent).toEqual(good);
  act(() => {
    result.current.startAgain();
  });
  expect(result.current.sent).toBeUndefined();
  expect(result.current.draft.name).toBe("");
});
