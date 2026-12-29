import { useEffect, useMemo, useState } from "react";
import { CanvasTexture, LinearFilter, SRGBColorSpace } from "three";

import { story } from "@/story/story";

import { say } from "./words";

const PX = 64;
const BOX = 96;
/** Scene text is drawn a little larger than its nominal size, so it stays readable at the camera's distance. */
export const GROW = 1.4;

export interface LabelProps {
  /** A key from words.ts, or text to draw as it is (a number, a code). */
  readonly text: string;
  /** Height of the letters, in scene units. */
  readonly size?: number;
  readonly at?: readonly [number, number, number];
  readonly align?: "start" | "center" | "end";
  readonly color?: string;
  readonly weight?: number;
  readonly mono?: boolean;
  /** Lies on a table top instead of standing up. */
  readonly flat?: boolean;
}

export const sceneFont = (mono: boolean) => {
  const style = getComputedStyle(document.documentElement);
  const named = style.getPropertyValue(mono ? "--c1-font-family-code" : "--c1-font-family-body").trim();
  return `${named ? `${named}, ` : ""}system-ui, sans-serif`;
};

/**
 * Text inside the scene: a value, an axis label or a legend entry, in the page's own font. It is drawn once to a
 * small canvas and shown on a flat panel, so it stays sharp and costs almost nothing per frame.
 */
export function Label({ text, size = 0.1, at = [0, 0, 0], align = "start", color = "#e6e7ea", weight = 500, mono, flat }: LabelProps) {
  const [fonts, setFonts] = useState(0);
  useEffect(() => {
    let live = true;
    void document.fonts.ready.then(() => live && setFonts(1));
    return () => {
      live = false;
    };
  }, []);

  const words = say(text);
  const drawn = useMemo(() => {
    const canvas = document.createElement("canvas");
    const pen = canvas.getContext("2d");
    if (!pen) return null;
    const font = `${weight} ${PX}px ${sceneFont(Boolean(mono))}`;
    pen.font = font;
    canvas.width = Math.ceil(pen.measureText(words).width) + 16;
    canvas.height = BOX;
    pen.font = font;
    pen.fillStyle = color;
    pen.textAlign = "center";
    pen.textBaseline = "middle";
    pen.direction = story.rtl ? "rtl" : "ltr";
    pen.fillText(words, canvas.width / 2, BOX / 2 + 2);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.minFilter = LinearFilter;
    texture.generateMipmaps = false;
    texture.anisotropy = 4;
    return { texture, ratio: canvas.width / BOX };
    // `fonts` redraws the text once the page's fonts have loaded.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words, color, weight, mono, fonts]);
  useEffect(() => () => drawn?.texture.dispose(), [drawn]);
  if (!drawn) return null;

  const height = (size * GROW * BOX) / PX;
  const width = height * drawn.ratio;
  const side = align === "center" ? 0 : align === "start" ? 1 : -1;
  return (
    <mesh position={[at[0] + (side * width) / 2, at[1], at[2]]} rotation={flat ? [-Math.PI / 2, 0, 0] : undefined} renderOrder={2}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={drawn.texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}
