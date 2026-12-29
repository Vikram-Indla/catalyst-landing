import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";

import { story } from "@/story/story";

import { BOX as TALL, inkMaterial, inkTexture, PX } from "./ink";
import { type InkName, inks } from "./kit";
import { GROW, sceneFont } from "./label";

const WIDE = 384;
const LONG = 1792;

interface CountProps {
  /** The number to show now. Nothing is known yet while it is null: a question mark is drawn. */
  readonly value: () => number | string | null;
  readonly suffix?: string;
  /** The value is in tenths: 13 reads 1.3. */
  readonly tenths?: boolean;
  /** Room for a sentence instead of a number, in ordinary weight. */
  readonly long?: boolean;
  readonly size?: number;
  readonly at?: readonly [number, number, number];
  readonly align?: "start" | "center" | "end";
  readonly color?: InkName;
}

/** A number in the scene that counts as the story plays. It redraws only when the figure it shows changes. */
export function Count({ value, suffix = "", tenths, long, size = 0.1, at = [0, 0, 0], align = "start", color = "text" }: CountProps) {
  const wide = long ? LONG : WIDE;
  const shown = useRef("");
  const drawn = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = wide;
    canvas.height = TALL;
    const texture = inkTexture(canvas);
    return { canvas, texture, material: inkMaterial(texture, "#fff") };
  }, [wide]);
  useEffect(() => {
    void document.fonts.ready.then(() => (shown.current = ""));
    return () => {
      drawn.texture.dispose();
      drawn.material.dispose();
    };
  }, [drawn]);

  useFrame(() => {
    const now = value();
    const text = now === null ? "?" : typeof now === "string" ? now : `${tenths ? (Math.round(now) / 10).toFixed(1) : Math.round(now)}${suffix}`;
    if (text === shown.current) return;
    shown.current = text;
    const pen = drawn.canvas.getContext("2d");
    if (!pen) return;
    pen.clearRect(0, 0, wide, TALL);
    pen.font = `${long ? 450 : 653} ${PX}px ${sceneFont(false)}`;
    pen.fillStyle = "#fff";
    drawn.material.color.set(inks[now === null ? "faint" : color]);
    pen.textBaseline = "middle";
    pen.textAlign = align === "center" ? "center" : align === "start" ? "left" : "right";
    pen.direction = long && story.rtl ? "rtl" : "ltr";
    pen.fillText(text, align === "center" ? wide / 2 : align === "start" ? 6 : wide - 6, TALL / 2 + 3);
    drawn.texture.needsUpdate = true;
  });

  const height = (size * GROW * TALL) / PX;
  const width = (height * wide) / TALL;
  const side = align === "center" ? 0 : align === "start" ? 1 : -1;
  return (
    <mesh material={drawn.material} position={[at[0] + (side * width) / 2, at[1], at[2]]} renderOrder={2}>
      <planeGeometry args={[width, height]} />
    </mesh>
  );
}
