import { ar } from "./ar";
import { en, type Content } from "./en";
import type { Locale } from "./site";

const contents: Readonly<Record<Locale, Content>> = { en, ar };

export const contentFor = (locale: Locale): Content => contents[locale];
export type { Content } from "./en";
