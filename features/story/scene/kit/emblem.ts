import { type IconName, iconPath } from "@catalyst/design-system";
import type { CanvasTexture, MeshBasicMaterial } from "three";

import { materialOf, textureOf } from "./ink";
import { colourOf, type Ink } from "./palette";

const grid = 16;
const sharp = 10;

/** One of Catalyst's own icons as a picture for the scene. */
export class Emblem {
  readonly material: MeshBasicMaterial;
  private readonly texture: CanvasTexture;

  constructor(icon: IconName, ink: Ink) {
    const canvas = document.createElement("canvas");
    canvas.width = grid * sharp;
    canvas.height = grid * sharp;
    const pen = canvas.getContext("2d");
    if (pen !== null) {
      pen.scale(sharp, sharp);
      pen.fillStyle = "white";
      pen.fill(new Path2D(iconPath(icon)), "evenodd");
    }
    this.texture = textureOf(canvas);
    this.material = materialOf(this.texture);
    this.material.color.copy(colourOf(`ink-${ink}`));
  }

  dispose(): void {
    this.texture.dispose();
    this.material.dispose();
  }
}
