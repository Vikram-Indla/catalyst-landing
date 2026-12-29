import next from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...next,
  ...nextTs,
  {
    // three.js objects (renderer, scene, materials) are changed in place every frame: that is how the library works.
    files: ["src/components/three/**"],
    rules: { "react-hooks/immutability": "off" },
  },
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts", "tools/**", "shots/**"] },
];

export default config;
