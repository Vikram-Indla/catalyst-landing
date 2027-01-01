import arAi from "@/messages/ar/ai.json" with { type: "json" };
import arCoverage from "@/messages/ar/coverage.json" with { type: "json" };
import arHubs from "@/messages/ar/hubs.json" with { type: "json" };
import arOpening from "@/messages/ar/opening.json" with { type: "json" };
import arQuestions from "@/messages/ar/questions.json" with { type: "json" };
import arPlans from "@/messages/ar/plans.json" with { type: "json" };
import arRequest from "@/messages/ar/request-access.json" with { type: "json" };
import arSecurity from "@/messages/ar/security.json" with { type: "json" };
import arShell from "@/messages/ar/shell.json" with { type: "json" };
import arStates from "@/messages/ar/states.json" with { type: "json" };
import arStory from "@/messages/ar/story.json" with { type: "json" };
import enAi from "@/messages/en/ai.json" with { type: "json" };
import enCoverage from "@/messages/en/coverage.json" with { type: "json" };
import enHubs from "@/messages/en/hubs.json" with { type: "json" };
import enOpening from "@/messages/en/opening.json" with { type: "json" };
import enPlans from "@/messages/en/plans.json" with { type: "json" };
import enQuestions from "@/messages/en/questions.json" with { type: "json" };
import enRequest from "@/messages/en/request-access.json" with { type: "json" };
import enSecurity from "@/messages/en/security.json" with { type: "json" };
import enShell from "@/messages/en/shell.json" with { type: "json" };
import enStates from "@/messages/en/states.json" with { type: "json" };
import enStory from "@/messages/en/story.json" with { type: "json" };
import { figuresIn } from "@/shared/functions/figures/figures";

import type { Locale } from "./locale";

const en = {
  ai: enAi,
  coverage: enCoverage,
  hubs: enHubs,
  opening: enOpening,
  plans: enPlans,
  questions: enQuestions,
  "request-access": enRequest,
  security: enSecurity,
  shell: enShell,
  states: enStates,
  story: enStory,
};

/** The shape of one locale's words, by feature. */
export type Messages = typeof en;

const ar: Messages = {
  ai: arAi,
  coverage: arCoverage,
  hubs: arHubs,
  opening: arOpening,
  plans: arPlans,
  questions: arQuestions,
  "request-access": arRequest,
  security: arSecurity,
  shell: arShell,
  states: arStates,
  story: arStory,
};

function withFigures<Words>(words: Words): Words;
function withFigures(words: unknown): unknown {
  if (typeof words === "string") return figuresIn("ar", words);
  if (Array.isArray(words)) return words.map((word) => withFigures<unknown>(word));
  if (typeof words !== "object" || words === null) return words;
  return Object.fromEntries(Object.entries(words).map(([key, word]) => [key, withFigures(word)]));
}

const arabic = withFigures(ar);

/** Every word of one locale, its figures in the digits of that language. */
export function messagesFor(locale: Locale): Messages {
  return locale === "ar" ? arabic : en;
}
