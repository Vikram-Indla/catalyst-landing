// Scrolls the whole film on the real graphics card and reports how long frames take. Usage: node tools/smooth.mjs <url>
import { createRequire } from "node:module";

const require = createRequire("C:/Users/Admin/Desktop/catalyst/Catalyst-One/package.json");
const { chromium } = require("@playwright/test");
const browser = await chromium.launch({ channel: "chrome", args: ["--enable-gpu", "--use-angle=d3d11", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(process.argv[2], { waitUntil: "load" });
await page.waitForTimeout(5000);
const result = await page.evaluate(async () => {
  const gl = document.createElement("canvas").getContext("webgl2");
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const story = document.querySelector("#story");
  const end = story.offsetTop + story.offsetHeight - innerHeight;
  const times = [];
  const start = performance.now();
  let last = start;
  await new Promise((done) => {
    const step = (now) => {
      times.push(now - last);
      last = now;
      const k = (now - start) / 24000;
      scrollTo({ top: end * k, behavior: "instant" });
      if (k < 1) requestAnimationFrame(step);
      else done();
    };
    requestAnimationFrame(step);
  });
  times.sort((a, b) => a - b);
  const at = (q) => Number(times[Math.floor(times.length * q)].toFixed(1));
  return { card: gl.getParameter(info.UNMASKED_RENDERER_WEBGL), frames: times.length, median: at(0.5), p95: at(0.95), p99: at(0.99), worst: at(0.9999) };
});
console.log(JSON.stringify(result));
await browser.close();
