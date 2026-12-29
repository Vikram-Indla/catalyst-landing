/**
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │ NOT CONNECTED. This form does not send a request anywhere yet.           │
 * │ There is no public endpoint for access requests today (the API's         │
 * │ access requests are for people who are already signed in).               │
 * └──────────────────────────────────────────────────────────────────────────┘
 *
 * This file is the only place the form talks to the outside world.
 * To connect it: set `send` below to a function that delivers the request
 * (for example a POST to the public endpoint, once one exists) and resolves
 * to `{ status: "sent" }`, or `{ status: "failed" }` when delivery fails.
 * Until then the page tells the visitor, truthfully, that nothing was sent.
 */
import type { AccessRequest } from "./validate";

export type SubmitResult =
  | { readonly status: "sent" }
  | { readonly status: "failed" }
  | { readonly status: "not-connected" };

export type Sender = (request: AccessRequest) => Promise<SubmitResult>;

/** The delivery function. `null` means not connected. */
const send: Sender | null = null;

/** True once a delivery function is set above. */
export const isConnected = (): boolean => send !== null;

/** Hands a checked request to the delivery function, if there is one. Never throws. */
export async function submitAccessRequest(
  request: AccessRequest,
  sender: Sender | null = send,
): Promise<SubmitResult> {
  if (!sender) return { status: "not-connected" };
  try {
    return await sender(request);
  } catch {
    return { status: "failed" };
  }
}
