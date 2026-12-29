import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import importPlugin from "eslint-plugin-import";
import jsxA11y from "eslint-plugin-jsx-a11y";
import tseslint from "typescript-eslint";

import { fileLines } from "./tools/lint/file-lines.mjs";

const routeFiles = [
  "app/**/page.tsx",
  "app/**/layout.tsx",
  "app/**/loading.tsx",
  "app/**/error.tsx",
  "app/**/global-error.tsx",
  "app/**/not-found.tsx",
  "app/**/route.ts",
  "app/**/template.tsx",
  "app/**/default.tsx",
  "next.config.ts",
  "vitest.config.ts",
  "playwright.config.ts",
  "eslint.config.mjs",
  "stylelint.config.mjs",
  "shared/i18n/request.ts",
];

const budgets = {
  "catalyst/file-lines": ["error", 250],
  "max-lines-per-function": ["error", { max: 50, skipBlankLines: true, skipComments: true }],
  complexity: ["error", 10],
  "max-depth": ["error", 3],
  "max-params": ["error", 5],
};

const hygieneSyntax = [
  {
    selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']",
    message: "Markup is never set as HTML; rich text is JSON the design system renders (ADR-008).",
  },
  {
    selector:
      "JSXOpeningElement[name.name='input'] > JSXAttribute[name.name='type'][value.value=/^(date|datetime-local|month|week)$/]",
    message:
      "A date is chosen with the design system's DatePicker, never the browser's date input.",
  },
  {
    selector: "CallExpression[callee.property.name='toUpperCase']",
    message: "Uppercase is a style (text-transform), never a string operation on copy.",
  },
  {
    selector: "CatchClause > BlockStatement[body.length=0]",
    message: "An error is never swallowed.",
  },
  {
    selector: "JSXOpeningElement[name.name=/^[a-z]/] > JSXAttribute[name.name='title']",
    message:
      "A title attribute is not a tooltip: use Tooltip, which keyboard and touch users can reach.",
  },
];

const formatMessage =
  "Numbers, dates and times are shown through the design system's format module, never formatted by hand.";

const displayFormatting = [
  {
    selector:
      "NewExpression[callee.object.name='Intl'][callee.property.name=/^(NumberFormat|DateTimeFormat|RelativeTimeFormat|DurationFormat|ListFormat)$/]",
    message: formatMessage,
  },
  {
    selector:
      "CallExpression[callee.property.name=/^(toLocaleString|toLocaleDateString|toLocaleTimeString|toFixed)$/]",
    message: formatMessage,
  },
];

const serverLists = [
  {
    selector:
      "CallExpression[callee.property.name=/^(sort|toSorted|filter|slice|reverse|toReversed)$/][callee.object.name='items']",
    message:
      "A list's rows are ordered, filtered and paged by the API (the list contract): send the state, never reshape a page in the browser.",
  },
  {
    selector:
      "CallExpression[callee.property.name=/^(sort|toSorted|filter|slice|reverse|toReversed)$/][callee.object.property.name='items']",
    message:
      "A list's rows are ordered, filtered and paged by the API (the list contract): send the state, never reshape a page in the browser.",
  },
];

const hygiene = {
  "no-console": "error",
  "no-empty": ["error", { allowEmptyCatch: false }],
  "no-restricted-properties": [
    "error",
    {
      object: "process",
      property: "env",
      message: "process.env is read in server/config.ts only.",
    },
  ],
  "no-restricted-syntax": ["error", ...hygieneSyntax, ...displayFormatting, ...serverLists],
  "no-restricted-imports": [
    "error",
    {
      patterns: [
        {
          group: ["@catalyst/design-system/*", "!@catalyst/design-system/*.css"],
          message: "Import the design system from its package root only.",
        },
      ],
    },
  ],
};

const types = {
  "@typescript-eslint/no-explicit-any": "error",
  "@typescript-eslint/consistent-type-assertions": ["error", { assertionStyle: "never" }],
  "@typescript-eslint/no-non-null-assertion": "error",
  "@typescript-eslint/ban-ts-comment": [
    "error",
    { "ts-expect-error": "allow-with-description", "ts-ignore": true, "ts-nocheck": true },
  ],
  "@typescript-eslint/switch-exhaustiveness-check": [
    "error",
    { considerDefaultExhaustiveForUnions: true },
  ],
  "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
  "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
  "import/no-default-export": "error",
};

export default defineConfig([
  globalIgnores([
    ".next/**",
    "out/**",
    "coverage/**",
    "node_modules/**",
    "next-env.d.ts",
    "test-results/**",
    "playwright-report/**",
  ]),
  { plugins: { catalyst: { rules: { "file-lines": fileLines } } } },
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.ts", "**/*.tsx"],
    extends: [tseslint.configs.strictTypeChecked, tseslint.configs.stylisticTypeChecked],
  },
  { files: ["**/*.tsx"], rules: jsxA11y.flatConfigs.strict.rules },
  { files: ["**/*.ts", "**/*.tsx"], rules: importPlugin.flatConfigs.recommended.rules },
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    settings: {
      "import/resolver": { typescript: { alwaysTryTypes: true }, node: true },
    },
    rules: { ...budgets, ...hygiene, ...types },
  },
  {
    files: ["**/*.mjs"],
    extends: [tseslint.configs.disableTypeChecked],
    rules: { ...budgets, "no-console": "off", "no-empty": ["error", { allowEmptyCatch: false }] },
  },
  {
    files: routeFiles,
    rules: { "import/no-default-export": "off" },
  },
  {
    files: ["packages/design-system/src/format/index.ts"],
    rules: { "no-restricted-syntax": ["error", ...hygieneSyntax, ...serverLists] },
  },
  {
    files: ["server/config.ts"],
    rules: { "no-restricted-properties": "off" },
  },
  {
    files: ["**/*.test.ts", "**/*.test.tsx"],
    rules: { "max-lines-per-function": "off", "catalyst/file-lines": "off" },
  },
  {
    files: ["e2e/**/*.ts"],
    rules: {
      "max-lines-per-function": "off",
      "no-restricted-syntax": [
        "error",
        {
          selector: "CallExpression[callee.property.name='waitForTimeout']",
          message: "Wait for the condition that matters, never for time.",
        },
      ],
    },
  },
  {
    files: ["packages/design-system/{src,tests}/base/**/*.tsx"],
    rules: { "@next/next/no-img-element": "off" },
  },
  {
    files: ["features/story/**/*.{ts,tsx}"],
    rules: { "react-hooks/immutability": "off" },
  },
]);
