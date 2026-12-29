import { sender, submitAccessRequest } from "@/features/request-access/logic/adapter";

const request = { kind: "individual", name: "Sara Ali", email: "sara@example.sa" } as const;

it("sends nowhere until it is connected, and says so", async () => {
  expect(sender).toBeUndefined();
  expect(await submitAccessRequest(request)).toBe("not-connected");
});

it("passes on the sender's answer, and calls a crash a failure", async () => {
  expect(await submitAccessRequest(request, () => Promise.resolve("sent"))).toBe("sent");
  expect(await submitAccessRequest(request, () => Promise.reject(new Error("down")))).toBe(
    "failed",
  );
});
