import { Sheet, sheet } from "@/features/story/scene/hubs/folio/sheet";

import { play, textsIn } from "../../play";

it("puts its text at the side its language starts from", async () => {
  const { root, written } = await play(
    <>
      <Sheet heading="Why" text="One" lines={2} />
      <Sheet heading="لماذا" text="واحدة" lines={2} isTurned />
    </>,
  );
  expect(written()).toEqual(expect.arrayContaining(["Why", "One", "لماذا", "واحدة"]));
  const [why, , because] = textsIn(root);
  expect(why?.position.x).toBeGreaterThan(-sheet.wide / 2);
  expect(why?.position.x).toBeLessThan(0);
  expect(because?.position.x).toBeGreaterThan(0);
});
