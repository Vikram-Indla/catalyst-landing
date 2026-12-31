import arCoverage from "@/messages/ar/coverage.json" with { type: "json" };
import arHubs from "@/messages/ar/hubs.json" with { type: "json" };
import arOpening from "@/messages/ar/opening.json" with { type: "json" };
import arQuestions from "@/messages/ar/questions.json" with { type: "json" };
import arPlans from "@/messages/ar/plans.json" with { type: "json" };
import arRequest from "@/messages/ar/request-access.json" with { type: "json" };
import arSecurity from "@/messages/ar/security.json" with { type: "json" };
import arSectors from "@/messages/ar/sectors.json" with { type: "json" };
import arShell from "@/messages/ar/shell.json" with { type: "json" };
import arStates from "@/messages/ar/states.json" with { type: "json" };
import arStory from "@/messages/ar/story.json" with { type: "json" };
import enCoverage from "@/messages/en/coverage.json" with { type: "json" };
import enHubs from "@/messages/en/hubs.json" with { type: "json" };
import enOpening from "@/messages/en/opening.json" with { type: "json" };
import enPlans from "@/messages/en/plans.json" with { type: "json" };
import enQuestions from "@/messages/en/questions.json" with { type: "json" };
import enRequest from "@/messages/en/request-access.json" with { type: "json" };
import enSecurity from "@/messages/en/security.json" with { type: "json" };
import enSectors from "@/messages/en/sectors.json" with { type: "json" };
import enShell from "@/messages/en/shell.json" with { type: "json" };
import enStates from "@/messages/en/states.json" with { type: "json" };
import enStory from "@/messages/en/story.json" with { type: "json" };

import type { Locale } from "./locale";

const en = {
  coverage: enCoverage,
  hubs: enHubs,
  opening: enOpening,
  plans: enPlans,
  questions: enQuestions,
  "request-access": enRequest,
  sectors: enSectors,
  security: enSecurity,
  shell: enShell,
  states: enStates,
  story: enStory,
};

/** The shape of one locale's words, by feature. */
export type Messages = typeof en;

const ar: Messages = {
  coverage: arCoverage,
  hubs: arHubs,
  opening: arOpening,
  plans: arPlans,
  questions: arQuestions,
  "request-access": arRequest,
  sectors: arSectors,
  security: arSecurity,
  shell: arShell,
  states: arStates,
  story: arStory,
};

/** Every word of one locale. */
export function messagesFor(locale: Locale): Messages {
  return locale === "ar" ? ar : en;
}
