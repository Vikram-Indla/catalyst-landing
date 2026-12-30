import "server-only";

/**
 * The two addresses the site needs from its host, each with a stand-in for a local copy. The sign-in address is read
 * when the server starts, the site's own address when the pages are built.
 */
export const config = {
  signInUrl: process.env.SIGN_IN_URL ?? "/",
  siteUrl: process.env.SITE_URL ?? "http://localhost:3400",
} as const;
