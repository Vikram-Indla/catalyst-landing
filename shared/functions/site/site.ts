/** The product's name, the same in every language, and the year in the page's foot. */
export const site = { name: "Catalyst", year: 2026 } as const;

/** Leads to the app's sign-in page. The server forwards it, so a new address needs no new build. */
export const signInPath = "/sign-in";

/** The page's sections, by the name in their address. */
export const sections = {
  top: "top",
  main: "main",
  sectors: "sectors",
  problems: "problems",
  story: "story",
  inside: "inside",
  others: "others",
  more: "more",
  security: "security",
  plans: "plans",
  questions: "questions",
  request: "request",
} as const;
