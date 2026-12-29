import { story } from "@/story/story";
import { ar } from "@/content/ar";
import { en } from "@/content/en";

/** The scene's words come from the page's own copy, so the first screen and the scene can never disagree. */
export const words = () => (story.rtl ? ar : en);
