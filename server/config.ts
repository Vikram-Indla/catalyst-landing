import "server-only";

/** The two addresses the page needs from its host, each with a stand-in for a local copy. */
export const config = {
  signInUrl: process.env.SIGN_IN_URL ?? "/sign-in",
  siteUrl: process.env.SITE_URL ?? "http://localhost:3400",
} as const;
