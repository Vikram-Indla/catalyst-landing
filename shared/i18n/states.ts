import ar from "@/messages/ar/states.json" with { type: "json" };
import en from "@/messages/en/states.json" with { type: "json" };

import type { Locale } from "./locale";

/**
 * The words of a page that broke, by the address it is at. An error page runs in the browser with nothing around it,
 * so it carries these few words itself.
 */
export function statesAt(path: string): { readonly locale: Locale; readonly states: typeof en } {
  return /^\/ar(\/|$)/.test(path) ? { locale: "ar", states: ar } : { locale: "en", states: en };
}
