import { CanvasTexture, LinearFilter, LinearMipmapLinearFilter, MeshBasicMaterial } from "three";

/** Letter height, and the height of the strip it is drawn on, in canvas pixels. */
export const PX = 96;
export const BOX = 144;

/** A canvas as a texture that stays clean when the scene shows it small or at an angle. */
export function inkTexture(canvas: HTMLCanvasElement): CanvasTexture {
  const texture = new CanvasTexture(canvas);
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 16;
  return texture;
}

/**
 * The material for text. The canvas gives only the shape of the letters and the colour is set here, so their edges
 * never darken; the small bias picks the sharper size of the picture.
 */
export function inkMaterial(texture: CanvasTexture, color: string): MeshBasicMaterial {
  const material = new MeshBasicMaterial({ map: texture, color, transparent: true, depthWrite: false, toneMapped: false });
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      "diffuseColor.a *= texture2D( map, vMapUv, -0.7 ).a;",
    );
  };
  material.customProgramCacheKey = () => "ink";
  return material;
}
