<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# The site — Agent Instructions

Scoped to `apps/site`, the docs site and what the browser tests drive.
The root `AGENTS.md` applies too, and
[The site](../../docs/development.md#the-site) says what the site is.

## Where things live

- `src/app` holds the routes, and little else: a page reads its address
  and hands on to a module of `src/<part>`.
  - `(root)` is the address with no theme, the first page in the first
    theme. `[theme]` is every page under a theme: `(home)`, `(site)` for
    the docs and the cases of each component, beside the navigation,
    and `(bare)` for one case alone, which the tests drive.
  - `global-not-found.tsx` is the page of every address that leads
    nowhere. The layout of `[theme]` sets `dynamicParams = false` for
    every route under it, as `docs/[...file]` does for itself, so an
    address that names no page is answered 404 by that one page, on a
    server and on a static host alike.
  - What is served as a file is a route that is written once, with
    `dynamic = "force-static"`: `llms.txt`, `search.json`, `og.png`,
    `apple-touch-icon.png`, and `docs/[...file]`, each page of the docs
    as plain Markdown, a component's spec in a file of its own. `robots.ts` and `sitemap.ts` are Next.js's own.
- `src/site` holds what the site says of itself: its name, where it is
  read and what its addresses start with (`site.ts`), the metadata of a
  page (`metadata.ts`), the pictures of a shared link and of the icon
  (`pictures.tsx`), and the version it draws (`version.ts`).
- `src/chrome` is what stands around a page: the document, the header,
  the navigation, the foot, and the screens of a page that was not
  found or that failed. `src/search` is the search, and `src/theme` the
  themes and the scheme.
- `src/docs` draws a page of `docs`: its groups and parts (`docs.ts`,
  `groups/`), its elements (`prose.tsx`), its tags (`page-tags.tsx`),
  the list of its sections, and what a coding agent reads of it
  (`llms.ts`, `plain-doc.ts`, `markdown-address.ts`).
- `src/home` is the first page: its hero, the showcase of components at
  work (`showcase/`, a panel a file), the form beside its own code
  (`sample-form.tsx`, which the page both runs and shows), what an app
  gets, a card for a few components, and what the name means.
- `src/components` is the overview of the components: a card for each
  (`component-card.tsx`, with what it shows of it, `thumbnail.tsx`).
  `src/icons` draws the set of icons on its page: a tile for each
  (`icon-tile.tsx`), in the groups of `icon-groups.ts`, from the table
  that the page holds. Both stand under the field of `src/filter`, which
  filters them.
- `src/playground` is the playground of a component's page: what frames
  one (`playground.tsx`), the controls that a component's source gives
  (`controls.ts`, read by the parser of the props tables), the code it
  writes (`code-of.ts`), and a module for each component in
  `definitions/`, named in `playgrounds.ts`.
- `src/foundations` draws the pictures of the pages of the foundations,
  each a tag that a page writes (`foundation-tags.tsx`).
- `src/cases` draws a case; `src/anatomy` draws a component's anatomy,
  and `src/specimens` what the example of a component hides at rest or
  on a phone, for its anatomy and for the rules of its use. Both are
  pictures: the playground and the examples are what answers.
  `src/lazy` holds back what loads its own code until it is about to be
  seen (`on-sight.tsx`).
- `browser` holds the browser tests: a file for each component, and
  `docs.test.ts`, `chrome.test.ts`, `search.test.ts`, `agents.test.ts`,
  `cases.test.ts`, `home.test.ts`, `components.test.ts`,
  `playground.test.ts` and `foundations.test.ts` for the site itself. `site.ts` and `pages.ts`
  hold what they share, `page-log.ts` what a page logs that fails a
  test, and `engines.ts` what differs from one engine to another.

## What is generated

- `src/cases/cases.generated.ts`,
  `src/docs/groups/components.generated.ts` and
  `src/icons/icons.generated.ts` are written by `pnpm registry --update`,
  from the folders of the binding, the pages of `docs/components`, and
  `src/docs/groups/components-order.ts`, which is written by hand, as
  `src/icons/icon-groups.ts` is. `pnpm check` compares them, and fails
  for a component or an icon that no group names.
- `next-env.d.ts`, `.next`, and `out` after a build for a static host,
  are written by Next.js, and not committed. A build for a static host
  replaces the build that `next start` serves: build again before the
  browser tests.

## Rules

- **An address that Next.js does not write goes through `addressOf`**
  (`src/site/site.ts`): the site is served from a folder on GitHub
  Pages, and Next.js writes that folder before the address of a `Link`
  and of nothing else. A file that a script fetches, and a link to a
  file such as `llms.txt`, would lead nowhere without it. An address for
  the public, in a page's metadata, is whole: `urlOf`.
- **Every page builds as a file.** Nothing reads a request: no cookie,
  no header, no search parameter on the server. The scheme and the kind
  of machine are set by the two scripts of the document, before the
  first paint, and again by `KeptMarks` when a change of theme puts a
  new `<html>` in place of the other.
- **A page has one `<h1>`.** A component that draws a page, and so a
  heading, is shown standing still (`DRAW_A_PAGE` of
  `src/cases/drawn.tsx`). The browser tests count the headings of every
  page.
- **A page of the site loads the cases of the components it shows.**
  The generated module imports each component's cases only when one is
  drawn: never import a `<name>.cases.tsx` from a module of the site.
  The first page alone names the few it shows a card of
  (`src/home/seen-case.tsx`), each loaded when its card is about to be
  seen, and never with the page.
- **The first page stays light.** What stands under its first screen
  and needs code of its own is held back by `OnSight`, and what can be
  drawn on the server, with the classes of a recipe on a plain element,
  is. Measure the JavaScript it loads before and after a change to it.
- **A theme is an address, and its sheet a plain `<style>` of the
  head** (`src/chrome/site-document.tsx`): the document of another
  theme writes over it. A sheet that the browser kept, as one with a
  `precedence` is, would stay under the next and win over the first
  again. A part of a page that shows another theme, or both color
  schemes, scopes it with `scopeOf` (`src/theme/theme-scope.tsx`). Where
  themes are only offered, each is shown in its own colors by the class
  of `lookOf`: three colors a theme, which every page has.
- **A picture of the foundations is drawn from what it shows.** A color
  is read from the theme's file, a contrast is computed with the core's
  own math and pairs, a state that only a pointer brings about is
  written by Tailwind from the recipe's classes (`forced-states.ts`),
  and an animation is the library's own class. Only what a table of the
  page states, a height, a radius, a step of the type scale, is written
  again in the picture, and a browser test compares the two.
- **The site is built from the library.** Its chrome uses the
  components, and a color is a token. It owns its words, so a literal
  in JSX is allowed here, and only here.
- **A file imports ten modules at most**, and a function is short: the
  linter refuses more. Split a module by what it is, not to get under
  the count.
- **A browser test opens a page with `open`** (`browser/site.ts`), which
  waits until the document says that the browser has taken over what
  the server drew (`data-ready`, set by `src/chrome/ready-mark.tsx`). A
  page loads the cases it shows after its own code, so a press before
  that mark may meet a control that does not answer yet.
- A change to the site is looked at in a browser, in each theme and
  scheme, at 1280 px and at 375 px, by keyboard, and `pnpm test:browser`
  is run: `pnpm check` does not run it.

## Adding a playground

The page of every component has one, and `playground.test.ts` fails for a
component without. The page shows it once `playgrounds.ts` names it.
Write `src/playground/definitions/<name>.tsx`: the values it
opens with, which also say which props it offers a control for, and a
function that renders the component with them. A control is derived
from the component's own props, those it inherits among them, where the
prop is a union of words, a boolean, a number or text; what cannot be derived, children that are no text, a
callback, a prop of another type, is written by hand, with the code
that the playground shows for it (`fixed`, `inside`). What an app calls,
as `toast`, and does not render is `called`, and its options are named in
`controls.ts` (`OPTIONS`).

## Adding a page

- **A page of the docs** is a Markdown file under `docs`. Name it in a
  group of `src/docs/groups` (`start.ts`, `foundations.ts`,
  `contributing.ts`): `pnpm docs:check` fails for a page that no group
  names. Its first heading is its title, and the first paragraph under
  it is what the site says of it: on the first page, in `llms.txt`, and
  to a search engine. Its navigation, its address, its Markdown file,
  its line in the sitemap and its entries in the search follow from the
  group.
- **The page of a component** is `docs/components/<name>.md`. Name the
  component in a group of `src/docs/groups/components-order.ts`, then
  run `pnpm registry --update`.
- **A part of the site** with a navigation of its own is a line in
  `AREAS` of `src/docs/docs.ts`.
- **A picture on a page of the foundations** is a tag that the page
  writes on a line of its own, `<Corners />`, drawn by a component of
  `src/foundations` that `foundation-tags.tsx` names. On GitHub the tag
  draws nothing, so the page states the same facts in words or in a
  table.
- **A route** that is no page of the docs is a folder of `src/app`. Give
  it its metadata with `metadataOf`, and a test in `browser`.
