import { chromium } from "@playwright/test";

const origin = process.env.SITE ?? "http://localhost:3400";
const seconds = 24;

async function scrollThrough(length) {
  const story = document.getElementById("story");
  const end = story.offsetTop + story.offsetHeight - window.innerHeight;
  const times = [];
  const start = performance.now();
  let last = start;
  await new Promise((done) => {
    const step = (now) => {
      times.push(now - last);
      last = now;
      const share = (now - start) / (length * 1000);
      window.scrollTo({ top: end * share, behavior: "instant" });
      if (share < 1) requestAnimationFrame(step);
      else done();
    };
    requestAnimationFrame(step);
  });
  times.sort((a, b) => a - b);
  const at = (share) => `${times[Math.floor(times.length * share)].toFixed(1)} ms`;
  return { frames: times.length, usual: at(0.5), slowest5: at(0.95), slowest1: at(0.99) };
}

const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-gpu", "--use-angle=d3d11", "--ignore-gpu-blocklist"],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(`${origin}${process.argv[2] ?? "/en"}`);
await page.locator("#story [data-ready='true']").waitFor({ timeout: 30_000 });
await page.waitForTimeout(1500);
console.log(await page.evaluate(scrollThrough, seconds));
await browser.close();
