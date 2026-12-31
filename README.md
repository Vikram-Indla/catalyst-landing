# Catalyst landing page

The public pages for Catalyst, in English and Arabic (right to left), light and dark:

- The first page: a first screen that shows the product, one 3D story that follows a single goal through the four main
  parts of STRATA, then what is around it, security, plans, questions and a request-access form.
- `/features/<name>`: one page for each other hub (projects, products, ideas, tests, releases, incidents, tasks and
  folio), each with a 3D story of its own. The "Features" menu in the top bar leads to them.
- `/industries/<name>`: one page for each kind of organisation (government, telecom, banking), with its own 3D story and
  its usual problems, each shown as it is today and as it is with Catalyst. The first page asks "Where do you work?" and
  the "Industries" menu leads to them too.

It is a project of its own, so three.js never enters the main app.

## Run it

```
npm install
npm run dev      # http://localhost:3400 (English at /en, Arabic at /ar)
npm run build    # then: npm run start
npm run verify   # every check, test and the production build
```

The browser tests (`npm run test:e2e`), `npm run shots` and `npm run smooth` use the Google Chrome of the computer.

## Where to edit

| What | File |
| --- | --- |
| Plans, prices, currency, feature lines, the "Sample prices" label | `features/plans/plans.ts` |
| All other text | `messages/en/*.json` and `messages/ar/*.json`, one file for each part of the page |
| Sign-in address | `SIGN_IN_URL`, read when the server starts: a change needs a restart, not a build |
| Site address | `SITE_URL`, read when the site is built |
| Where a request for access goes | `features/request-access/logic/adapter.ts` |
| When things happen in the story of STRATA | `features/story/logic/` (`steps.ts` first) |
| A hub's story: its words, its numbers, its scene | `messages/<language>/hubs.json`, `features/story/logic/hubs/`, `features/story/scene/hubs/` |
| An industry's page: its problems, its story | `messages/<language>/sectors.json`, `features/sectors/`, `features/story/logic/sectors/`, `features/story/scene/sectors/` |
| Which industries there are, their icons and colours | `shared/functions/sectors/sectors.ts` |
| Which hubs there are, their icons and colours | `shared/functions/hubs/hubs.ts` |

To edit a price, change `amount` in `plans.ts`. The "Sample prices" label is off; set `showSampleLabel` to `true` to show it.

## Before going live

- **Every price is a sample** (SAR 49 and SAR 99 per user, per month). The feature lines are a first draft.
- **The request form is not connected.** It checks the details and then says, truthfully, that nothing was sent. Set
  `sender` in `adapter.ts` to a function that delivers the request, and the thank-you message appears on its own.
- "Sign in" leads to `/sign-in`, which forwards to `SIGN_IN_URL`. Until that is set it leads back to the first page.
- Search engines are asked not to list the page (`robots` in `app/[locale]/layout.tsx`). Remove that at launch.
- Every figure, name and piece of work in the product screen and the stories is an example. None is a customer's.

## Run it in a container

```
docker build --build-arg SITE_URL=https://<this site> -t catalyst-landing .
docker run -p 8080:8080 -e SIGN_IN_URL=https://<the app>/sign-in catalyst-landing
```

The same image runs on Google Cloud Run. To change the sign-in address there, change `SIGN_IN_URL` on the service.

## How the code is arranged

`app/` holds the routes, `features/<name>/` one part of the page each, `shared/` what they share, and
`packages/design-system/` the tokens and base components. Each source file has a test at the same path in a `tests/`
folder. The rules are Catalyst-One's own, copied: ESLint, Stylelint, Prettier and the checks in `tools/checks/`.

Where this project differs from Catalyst-One, and why:

- three.js elements are written in `features/story/scene/`, the one place outside the design system with bare elements,
  and that folder may change objects in place (`react-hooks/immutability`): a scene does that every frame.
- Plans and prices are in one two-language file instead of the message files, so their owner edits one place.
- `page-tokens.css` adds the page's and the scene's own sizes and colours beside the copy of Catalyst-One's `tokens.css`.

## Licences

- three.js and @react-three/fiber: MIT. Every 3D object is built in code; there are no downloaded models or pictures.
- Atlassian Sans and Mono: SIL Open Font License, see `shared/fonts/OFL.txt`. Noto Sans Arabic: the same licence.
- `public/hubs/strata.png`: the STRATA mark, from Catalyst-One itself.
- The tokens, icons and mark are Catalyst-One's. If they change there, copy them again.
