import { mkdirSync } from "node:fs";

import { chromium } from "@playwright/test";

const origin = process.env.SITE ?? "http://localhost:3400";
const screens = { desktop: [1440, 900], phone: [390, 844] };
const moments = [0.5, 1.5, 1.8, 2.8, 3.7, 4.5, 5.1, 5.86, 6.55, 7.2, 8, 8.78, 9.5, 11];
const places = ["top", ...moments, "more", "security", "plans", "questions", "request"];

function goTo(place) {
  if (typeof place === "string") {
    document.getElementById(place)?.scrollIntoView({ behavior: "instant" });
    return;
  }
  const story = document.getElementById("story");
  const room = story.offsetHeight - window.innerHeight;
  window.scrollTo({ top: story.offsetTop + (room * place) / 11, behavior: "instant" });
}

async function shoot(browser, name, [width, height], locale) {
  const isPhone = name === "phone";
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: isPhone ? 2 : 1,
    isMobile: isPhone,
    hasTouch: isPhone,
    reducedMotion: "reduce",
  });
  await page.goto(`${origin}/${locale}`);
  await page.locator("#story [data-ready='true']").waitFor({ timeout: 30_000 });
  for (const [index, place] of places.entries()) {
    await page.evaluate(goTo, place);
    await page.waitForTimeout(700);
    const order = String(index + 1).padStart(2, "0");
    await page.screenshot({
      path: `shots/${name}-${locale}-${order}-${String(place).replace(".", "_")}.png`,
    });
  }
  await page.close();
}

mkdirSync("shots", { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
await Promise.all(
  Object.entries(screens).flatMap(([name, size]) =>
    ["en", "ar"].map((locale) => shoot(browser, name, size, locale)),
  ),
);
await browser.close();
console.log("shots/: one picture for each place, on a computer and a phone, in both languages");
