import { scenes } from "@/features/story/components/hub-story/scenes";
import { hubSlugs } from "@/shared/functions/hubs/hubs";

it("has a scene for every hub", () => {
  expect(Object.keys(scenes)).toEqual([...hubSlugs]);
});
