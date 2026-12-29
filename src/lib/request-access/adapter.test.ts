import { describe, expect, it, vi } from "vitest";

import { isConnected, submitAccessRequest } from "./adapter";

const request = { kind: "individual", name: "Sara Ali", email: "sara@example.sa" } as const;

describe("submitAccessRequest", () => {
  it("is not connected yet and says so instead of claiming success", async () => {
    expect(isConnected()).toBe(false);
    expect(await submitAccessRequest(request)).toEqual({ status: "not-connected" });
  });

  it("returns what a connected sender returns", async () => {
    const sender = vi.fn().mockResolvedValue({ status: "sent" });
    expect(await submitAccessRequest(request, sender)).toEqual({ status: "sent" });
    expect(sender).toHaveBeenCalledWith(request);
  });

  it("reports a failure when the sender throws", async () => {
    const sender = vi.fn().mockRejectedValue(new Error("offline"));
    expect(await submitAccessRequest(request, sender)).toEqual({ status: "failed" });
  });
});
