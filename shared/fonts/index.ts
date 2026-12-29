import { Noto_Sans_Arabic } from "next/font/google";
import localFont from "next/font/local";

const sans = localFont({
  src: [{ path: "./AtlassianSans.v3.ttf", weight: "100 900", style: "normal" }],
  variable: "--c1-font-family-sans",
  display: "swap",
});
const mono = localFont({
  src: [{ path: "./AtlassianMono.v2.ttf", weight: "100 800", style: "normal" }],
  variable: "--c1-font-family-mono",
  display: "swap",
  preload: false,
});
const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--c1-font-family-arabic",
  display: "swap",
  preload: false,
});

/** Catalyst-One's own faces, under the names its tokens expect. */
export const fontClassName = `${sans.variable} ${mono.variable} ${arabic.variable}`;
