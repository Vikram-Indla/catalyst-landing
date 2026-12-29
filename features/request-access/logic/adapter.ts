import type { AccessRequest } from "./validate";

/** What became of a request. */
export type SubmitResult = "sent" | "failed" | "not-connected";

/** Delivers a request and says what became of it. */
export type Sender = (request: AccessRequest) => Promise<SubmitResult>;

/**
 * NOT CONNECTED: this form does not send a request anywhere yet, and the page says so. There is no public endpoint for
 * access requests today; the ones in the API are for people who are already signed in. This is the only place where
 * the form talks to the outside world: to connect it, set `sender` to a function that delivers the request and answers
 * "sent", or "failed" when it could not.
 */
export const sender: Sender | undefined = undefined;

/** Hands a checked request to the sender, if there is one. It never throws. */
export async function submitAccessRequest(
  request: AccessRequest,
  send: Sender | undefined = sender,
): Promise<SubmitResult> {
  if (send === undefined) return "not-connected";
  try {
    return await send(request);
  } catch {
    return "failed";
  }
}
