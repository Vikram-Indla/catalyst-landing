# Catalyst landing page

The public page for Catalyst: a first screen that shows the product, one 3D story that follows a single goal through all eight modules, then security,
plans, questions and a request-access form. English and Arabic (right to left), light and dark.

It is a separate project on purpose, so three.js never enters the main app (`Catalyst-One`).

## Run it

```
npm install
npm run dev      # http://localhost:3400  (opens /en; Arabic is /ar)
npm run verify   # types, lint, tests and a production build
npm run start    # serve the production build on port 3400
```

## Where to edit

| What | File |
| --- | --- |
| Plan names, prices, currency, period, feature lines, the "Sample prices" label | `src/content/plans.ts` |
| All other page text | `src/content/en.ts` and `src/content/ar.ts` (same keys in both) |
| Sign-in link and site address | `src/content/site.ts`, or `NEXT_PUBLIC_SIGN_IN_URL` and `NEXT_PUBLIC_SITE_URL` |
| Where the access request goes | `src/lib/request-access/adapter.ts` |

To hide the "Sample prices" label, set `showSampleLabel: false` in `src/content/plans.ts`.

## Placeholders: change before going live

- **Every price is a sample** (SAR 49 and SAR 99 per user per month). Plan features are a first draft.
- **The request form is not connected.** `adapter.ts` has `send = null`, so the form checks the details and then says,
  truthfully, that nothing was sent. Set `send` to a function that posts to a real endpoint and the success message
  appears on its own. There is no public endpoint in the API yet (`access_requests.go` is for people already signed in).
- The sign-in link points to `/sign-in` and the site address to `http://localhost:3400` until the two variables are set.
- The page asks search engines not to index it (`robots` in `src/app/[locale]/layout.tsx`). Remove that at launch.
- Wording is a draft for the product owner. It claims only what the product does; no certificates, customers or figures.

- Every figure in the story (the nine STRATA measures, idea scores, checks, times, task counts, the 30, 17 and 10 days),
  the six pieces of work and the people's names are an example, not real
  data. They live under `screen` and `goal` in `src/content/en.ts` and `ar.ts`; the chart's months are in
  `src/components/hero/screen.tsx`. When things move in the story is set in `src/story/story.ts`.

## Look and feel

Colours, fonts, radii, shadows and icons are Catalyst-One's own:

- `src/styles/catalyst-tokens.css` is a copy of `Catalyst-One/packages/design-system/src/tokens/tokens.css`.
- `src/fonts/` holds Atlassian Sans and Atlassian Mono, copied from `Catalyst-One/shared/fonts/screen` (SIL Open Font
  License, see `src/fonts/OFL.txt`). Arabic uses Noto Sans Arabic (SIL Open Font License) through `next/font`.
- Icons in `src/components/site/marks.tsx` are copied from `Catalyst-One/packages/design-system/src/icons`.

If those change in Catalyst-One, copy them again.

## 3D

All models are built in code with three.js (MIT) and @react-three/fiber (MIT). There are no downloaded models,
textures or images. The scene loads after the first paint, caps the pixel ratio, pauses off screen and frees its
resources. Without WebGL, or with reduced motion, the page shows still drawings or settled scenes instead.
Add `?webgl=0` or `?motion=reduce` to the address to see those.

`tools/shots.mjs` takes review screenshots of a running copy (it borrows Playwright from `Catalyst-One`).
