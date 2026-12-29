// Joins screenshots into one picture for review. Usage: node tools/sheet.mjs <out> <columns> <width> <file...>
import sharp from "sharp";

const [out, columns, width, ...files] = process.argv.slice(2);
const wide = Number(width);
const tiles = await Promise.all(files.map((file) => sharp(file).resize({ width: wide }).toBuffer({ resolveWithObject: true })));
const tall = Math.max(...tiles.map((tile) => tile.info.height));
const across = Number(columns);
await sharp({ create: { width: across * (wide + 8), height: Math.ceil(tiles.length / across) * (tall + 8), channels: 3, background: "#888" } })
  .composite(tiles.map((tile, i) => ({ input: tile.data, left: (i % across) * (wide + 8), top: Math.floor(i / across) * (tall + 8) })))
  .png()
  .toFile(out);
