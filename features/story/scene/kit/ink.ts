import { CanvasTexture, LinearFilter, LinearMipmapLinearFilter, MeshBasicMaterial } from "three";

import { colourOf, type Ink } from "./palette";

const letters = 96;
const strip = 144;
const grow = 1.4;

/** Where text stands against its point: it starts there, is centred on it, or ends there. */
export type Align = "left" | "center" | "right";

interface Writing {
  readonly text: string;
  readonly weight: number;
  readonly align: Align;
  readonly isRtl: boolean;
}

function fontOf(weight: number): string {
  const family = getComputedStyle(document.documentElement)
    .getPropertyValue("--c1-font-family-body")
    .trim();
  return [weight, `${letters}px`, family === "" ? "sans-serif" : family].join(" ");
}

/** A picture for the graphics card that stays sharp from afar and from the side. */
export function textureOf(canvas: HTMLCanvasElement): CanvasTexture {
  const texture = new CanvasTexture(canvas);
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 16;
  return texture;
}

/** A material that shows only the shape in a picture, in a colour of its own. */
export function materialOf(texture: CanvasTexture): MeshBasicMaterial {
  const material = new MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      "diffuseColor.a *= texture2D( map, vMapUv, -0.7 ).a;",
    );
  };
  material.customProgramCacheKey = () => "ink";
  return material;
}

/**
 * A strip of text for the scene. The canvas gives only the shape of the letters and the material their colour, so the
 * edges never darken. Its size follows from the height of its letters.
 */
export class Inscription {
  readonly material: MeshBasicMaterial;
  private readonly canvas = document.createElement("canvas");
  private readonly texture: CanvasTexture;
  private shown = "";

  constructor(private readonly wide?: number) {
    this.canvas.width = wide ?? strip;
    this.canvas.height = strip;
    this.texture = textureOf(this.canvas);
    this.material = materialOf(this.texture);
  }

  write(writing: Writing, ink: Ink): void {
    const key = [writing.text, writing.weight, ink].join("|");
    if (key === this.shown) return;
    this.shown = key;
    this.material.color.copy(colourOf(`ink-${ink}`));
    const pen = this.canvas.getContext("2d");
    if (pen !== null) this.draw(pen, writing);
    this.texture.needsUpdate = true;
  }

  forget(): void {
    this.shown = "";
  }

  sizeFor(height: number): readonly [number, number] {
    const tall = (height * grow * strip) / letters;
    return [(tall * this.canvas.width) / strip, tall];
  }

  dispose(): void {
    this.texture.dispose();
    this.material.dispose();
  }

  private draw(pen: CanvasRenderingContext2D, { text, weight, align, isRtl }: Writing): void {
    const font = fontOf(weight);
    pen.font = font;
    if (this.wide === undefined) this.canvas.width = Math.ceil(pen.measureText(text).width) + 24;
    const { width } = this.canvas;
    pen.clearRect(0, 0, width, strip);
    pen.font = font;
    pen.fillStyle = "white";
    pen.textBaseline = "middle";
    pen.textAlign = align;
    pen.direction = isRtl ? "rtl" : "ltr";
    const edge = { left: 6, center: width / 2, right: width - 6 };
    pen.fillText(text, edge[align], strip / 2 + 3);
  }
}

/** How far the middle of a strip lies from its point. */
export function shiftOf(align: Align, width: number): number {
  return { left: width / 2, center: 0, right: -width / 2 }[align];
}
