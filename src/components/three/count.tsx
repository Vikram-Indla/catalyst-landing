import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { CanvasTexture, LinearFilter, SRGBColorSpace } from "three";

import { sceneFont, GROW } from "./label";

const PX = 64;
const WIDE = 256;
const TALL = 96;

interface CountProps {
  /** The number to show now. Nothing is known yet while it is null: a question mark is drawn. */
  readonly value: () => number | null;
  readonly suffix?: string;
  /** The value is in tenths: 13 reads 1.3. */
  readonly tenths?: boolean;
  readonly size?: number;
  readonly at?: readonly [number, number, number];
  readonly align?: "start" | "center" | "end";
  readonly color?: string;
}

/** A number in the scene that counts as the story plays. It redraws only when the figure it shows changes. */
export function Count({ value, suffix = "", tenths, size = 0.1, at = [0, 0, 0], align = "start", color = "#e6e7ea" }: CountProps) {
  const shown = useRef("");
  const drawn = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = WIDE;
    canvas.height = TALL;
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.minFilter = LinearFilter;
    texture.generateMipmaps = false;
    texture.anisotropy = 4;
    return { canvas, texture };
  }, []);
  useEffect(() => {
    void document.fonts.ready.then(() => (shown.current = ""));
    return () => drawn.texture.dispose();
  }, [drawn]);

  useFrame(() => {
    const now = value();
    const text = now === null ? "?" : `${tenths ? (Math.round(now) / 10).toFixed(1) : Math.round(now)}${suffix}`;
    if (text === shown.current) return;
    shown.current = text;
    const pen = drawn.canvas.getContext("2d");
    if (!pen) return;
    pen.clearRect(0, 0, WIDE, TALL);
    pen.font = `650 ${PX}px ${sceneFont(false)}`;
    pen.fillStyle = now === null ? "#96999e" : color;
    pen.textBaseline = "middle";
    pen.textAlign = align === "center" ? "center" : align === "start" ? "left" : "right";
    pen.direction = "ltr";
    pen.fillText(text, align === "center" ? WIDE / 2 : align === "start" ? 4 : WIDE - 4, TALL / 2 + 2);
    drawn.texture.needsUpdate = true;
  });

  const height = (size * GROW * TALL) / PX;
  const width = (height * WIDE) / TALL;
  const side = align === "center" ? 0 : align === "start" ? 1 : -1;
  return (
    <mesh position={[at[0] + (side * width) / 2, at[1], at[2]]} renderOrder={2}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={drawn.texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}
