// Takes screenshots of the running site for review. Usage: node tools/shots.mjs <name> <url> <width> <height> <y1,y2,...>
// y values are fractions of the film (0..1) when prefixed with "f", otherwise pixels; "end" scrolls to the bottom.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";

const require = createRequire("C:/Users/Admin/Desktop/catalyst/Catalyst-One/package.json");
const { chromium } = require("@playwright/test");
const [name, url, width, height, list, flags = ""] = process.argv.slice(2);
mkdirSync("shots", { recursive: true });
const browser = await chromium.launch({ channel: "chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const context = await browser.newContext({
  viewport: { width: Number(width), height: Number(height) },
  deviceScaleFactor: 1,
  reducedMotion: flags.includes("reduce") ? "reduce" : "no-preference",
  colorScheme: flags.includes("dark") ? "dark" : "light",
});
const page = await context.newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(7000);
for (const at of list.split(",")) {
  const y = await page.evaluate((at) => {
    const film = document.querySelector("#top");
    const total = document.documentElement.scrollHeight - innerHeight;
    if (at === "end") return total;
    if (at.startsWith("f")) return Math.round((film.offsetHeight - innerHeight) * Number(at.slice(1)));
    if (at.startsWith("#")) return Math.round(document.querySelector(at).getBoundingClientRect().top + scrollY - 70);
    if (at.startsWith("b")) {
      const [i, p = "0"] = at.slice(1).split("+");
      const beat = document.querySelector(`section[data-beat="${i}"]`);
      return Math.round(beat.offsetTop + beat.offsetHeight * Number(p));
    }
    return Number(at);
  }, at);
  await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
  await page.waitForTimeout(Number(process.env.SETTLE ?? 4000));
  await page.screenshot({ path: `shots/${name}-${at.replace(/[#+.]/g, "_")}.png` });
}
console.log(errors.length ? "ERRORS:\n" + errors.join("\n") : "no console errors");
await browser.close();
