/** Each request's score, in the order of `requests` in the messages, which is also the order they end in. */
export const scores: readonly number[] = [86, 81, 74, 70, 52, 47, 41, 33, 20];

/** The first request's answers to the four questions, out of 100. */
export const answers: readonly number[] = [92, 88, 85, 79];

/** The place each request has in the first pile. */
export const pile: readonly number[] = [4, 7, 0, 5, 2, 8, 3, 6, 1];

/** How many requests the year has room for. */
export const room = 4;

/** The place on the road a request has before and after the new law: it moves back by one, the first one stays. */
export function placeOf(request: number, isAfter: boolean): number {
  return isAfter && request > 0 ? request + 1 : request;
}

/** When a place of the road is delivered. */
export function deliveredAt(place: number): number {
  return 5.08 + place * 0.12;
}
