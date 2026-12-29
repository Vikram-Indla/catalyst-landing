const tokenSource = [
  "packages/design-system/src/tokens/tokens.css",
  "packages/design-system/src/tokens/page-tokens.css",
];
const literalColorFunctions = ["rgb", "rgba", "hsl", "hsla", "color", "color-mix"];
const rawUnits = ["px", "rem", "em", "vh", "vw", "svh", "dvh", "ch", "pt"];
const physicalProperties = [
  "margin-left",
  "margin-right",
  "padding-left",
  "padding-right",
  "left",
  "right",
  "border-left",
  "border-right",
  "border-left-width",
  "border-right-width",
  "border-left-color",
  "border-right-color",
  "border-left-style",
  "border-right-style",
  "border-top-left-radius",
  "border-top-right-radius",
  "border-bottom-left-radius",
  "border-bottom-right-radius",
  "float",
  "clear",
];
const focusProperties = [
  "outline",
  "outline-color",
  "outline-style",
  "outline-width",
  "outline-offset",
];
const focusSource = ["packages/design-system/src/reset.css"];
const token = (prefix) => new RegExp(`^var\\(--c1-${prefix}[a-z0-9-]*\\)`);

const config = {
  extends: ["stylelint-config-standard"],
  ignoreFiles: [".next/**", "coverage/**", "node_modules/**", "tools/checks/selftest/plants/**"],
  rules: {
    "selector-class-pattern": "^[a-z][a-zA-Z0-9]*$",
    "property-no-unknown": [true, { ignoreProperties: ["composes"] }],
    "selector-id-pattern": "^$",
    "selector-max-id": 0,
    "max-nesting-depth": 2,
    "declaration-no-important": true,
    "color-no-hex": true,
    "color-named": "never",
    "function-disallowed-list": literalColorFunctions,
    "unit-disallowed-list": [
      rawUnits,
      { ignoreMediaFeatureNames: { px: ["min-width", "max-width"] } },
    ],
    "property-disallowed-list": [...physicalProperties, ...focusProperties],
    "declaration-property-value-disallowed-list": {
      "/^(text-align|float|clear)$/": ["left", "right"],
      "/^inset/": ["/left|right/"],
      outline: ["none", "0"],
      "/^z-index$/": ["/^[0-9]+$/"],
      "/^font-family$/": ["/^(?!var\\(--c1-font-family-)(?!inherit$).*$/"],
      "/^box-shadow$/": ["/^(?!var\\(--c1-elevation-shadow-)(?!none$).*$/"],
      "/^(transition|animation)(-duration)?$/": ["/[0-9]+m?s/"],
      "/^(transition|animation)$/": ["/^(?!none$)(?!.*var\\(--c1-duration-[a-z]+\\)).*$/"],
      "/^(transition|animation)-duration$/": ["/^(?!var\\(--c1-duration-[a-z]+\\)$).*$/"],
      "/^border(-(start|end)){0,2}-radius$/": [
        "/^(?!var\\(--c1-radius-[a-z0-9-]+\\)$)(?!0$)(?!50%$).*$/",
      ],
      "/^(border(-(block|inline)(-(start|end))?)?-width|outline-width)$/": [
        "/^(?!var\\(--c1-border-width-[a-z]+\\)$)(?!0$).*$/",
      ],
      "/^(border(-(block|inline)(-(start|end))?)?|outline)$/": [
        "/^(?!var\\(--c1-border-width-[a-z]+\\) )(?!none$)(?!0$).*$/",
      ],
    },
    "declaration-property-value-allowed-list": {
      "z-index": [token("z-"), "auto"],
      "font-family": [token("font-family-"), "inherit"],
    },
    "alpha-value-notation": "number",
    "custom-property-empty-line-before": null,
    "media-feature-range-notation": "prefix",
    "declaration-property-value-no-unknown": null,
    "custom-property-pattern": "^c1-[a-z0-9-]+$",
  },
  overrides: [
    {
      files: focusSource,
      rules: { "property-disallowed-list": physicalProperties },
    },
    {
      files: tokenSource,
      rules: {
        "color-no-hex": null,
        "color-hex-length": null,
        "function-disallowed-list": null,
        "unit-disallowed-list": null,
        "value-keyword-case": null,
        "declaration-property-value-disallowed-list": null,
        "declaration-property-value-allowed-list": null,
        "selector-not-notation": null,
        "custom-property-pattern": null,
      },
    },
  ],
};

export default config;
