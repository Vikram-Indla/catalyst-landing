import { scenes } from "@/features/story/components/tale-story/scenes";
import { hubSlugs } from "@/shared/functions/hubs/hubs";
import { sectorSlugs } from "@/shared/functions/sectors/sectors";

it("has a scene for every hub and every sector", () => {
  expect(Object.keys(scenes)).toEqual([...hubSlugs, ...sectorSlugs]);
});
