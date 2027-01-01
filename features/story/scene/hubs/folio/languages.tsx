import { during } from "../../../logic/easing";
import { turnedAt } from "../../../logic/hubs/folio";
import { Chip } from "../../parts/chip";
import { Move } from "../../parts/move";
import type { HubSceneProps } from "../hub-stage";
import { Sheet } from "./sheet";

type LanguagesProps = Pick<HubSceneProps<"folio">, "words">;

/** The page in both languages, turned from one to the other with its layout. */
export function Languages({ words }: LanguagesProps) {
  const sides = [
    { heading: words.heading, text: words.answer, body: words.body, isBack: false },
    { heading: words.arabic, text: words.arabicAnswer, body: words.arabicBody, isBack: true },
  ];
  return (
    <>
      <Move
        pose={(t) => ({
          y: -0.35,
          z: 0.2,
          turn: turnedAt(t) * Math.PI,
          size: during(t, 5.04, 7) * 1.12,
        })}
      >
        {sides.map(({ heading, text, body, isBack }) => (
          <Move
            key={heading}
            pose={(t) => ({
              turn: isBack ? Math.PI : 0,
              z: isBack ? -0.06 : 0.06,
              size: turnedAt(t) > 0.5 === isBack ? 1 : 0,
            })}
          >
            <Sheet heading={heading} text={text} body={body} letters={0.24} isTurned={isBack} />
          </Move>
        ))}
      </Move>
      <Move pose={(t) => ({ y: 2.4, z: 0.1, size: during(t, 5.1, 7) })}>
        {[words.english, words.arabicName].map((name, n) => (
          <Move key={name} pose={() => ({ x: n === 0 ? -0.95 : 0.95 })}>
            <Chip
              states={[
                { text: name, tone: "idle" },
                { text: name, tone: "good" },
              ]}
              now={(t) => (turnedAt(t) > 0.5 === (n === 1) ? 1 : 0)}
              size={0.18}
            />
          </Move>
        ))}
      </Move>
    </>
  );
}
