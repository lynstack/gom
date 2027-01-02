# Development

This page is for anyone who works in the repository: what is where, what
to run, and how a component comes to exist.

## Set up

The repository is a pnpm workspace. `package.json` names the pnpm version
and the Node.js version, which pnpm downloads when the machine has
another.

```sh
pnpm install
pnpm check
```

## Layout

What exists today:

```text
docs/                    what is true of the project, for people and agents: the pages of the site
  start/                 what Gốm is, and how an app installs it
  guides/                how an app does one thing with it: a theme, a form, its own styles
  foundations/           the design language, a page for each part of it, and the checklist
  components/            one page for each component
packages/core/           @lynstack/gom-core: the stylesheet, the themes, the recipes, the color math
  src/<component>/       the recipe of one component, with its test
  src/<entry>/           what else an app imports: announce, color, focus, roving-focus, scroll
  src/parts/             the classes that the recipes of several components share
  src/checks/            what the repository runs on itself: the checks of the themes, the recipes and the sources
packages/react/          @lynstack/gom-react: the components for React, their cases and their examples
  src/<component>/       one component: its modules, its entry, its cases, its test, and its examples in examples/
  src/shared/            what several components use, and the names of the parts
apps/site/               the site: the docs, every component in every case, and the browser tests that drive it
  src/app/               the routes
  src/<part>/            the modules of one part of it: anatomy, cases, chrome, code, docs, home, search, site, specimens, theme
  browser/               the browser tests, a file for each component
tooling/vitest-config/   how every test runs: the presets, their guards, their proofs
tooling/lint/            the lint rules that several packages share
scripts/                 Node.js programs for maintainers, in TypeScript
  api/                   keeps the public API of each package in api/
  directives/            checks that the build kept "use client" in each module
  packed/                checks the packages as an app installs them: packed, in a flat host and in one installed with pnpm
  docs/                  checks the Markdown files (links, what the docs may name), and writes what they hold of the sources
  package-docs/          writes the docs that an app reads into the built package, as plain Markdown
  registry/              writes the two modules of the site that name every component, and compares them with the disk
  shared/                what several scripts use
api/                     the public API of each package, one file each
.changeset/              the changes that users notice, until a release
vitest.config.ts         the tests of every package, in one process
.github/                 CI, which runs pnpm check and the browser tests, and what publishes a release and its docs
```

A package has one entry for each subpath an app imports, and no root
entry. An entry is a line in `exports` of its `package.json`, which
names the built module, `./dist/button/button.js`: the build reads its
entries there, and builds each from the module of `src` at the same
place.

A module of a package imports one of its own folder, or of a folder
under it, by a relative path, and one of any other folder from the
sources, as `#src/parts/button-parts.ts`: `imports` of the package's
`package.json` resolves it, for TypeScript, the build, the tests and the
site alike. The linter refuses a path that climbs with `../`, so a
module says where what it takes is, not how far away. The build writes
the path between the two built files, so no module that an app installs
imports by `#src`.

What the repository lists of its components is written from what is on
disk, so that a new component leaves no list to edit:

| What                                                              | Written from                                                                      | By                                                   | Checked by                    |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------- | ----------------------------- |
| The entries that the build builds                                 | `exports` of the package                                                          | `tsdown.config.ts`                                   | The build, on each run        |
| The recipes that the tests check                                  | Every module of the core, and every entry of the binding                          | `recipes.test.ts`, `rings.test.ts`, `parts.test.tsx` | `pnpm test`                   |
| The cases and the pages of the components on the site             | The folders of the binding, the pages of `docs/components`, `components-order.ts` | `pnpm registry --update`                             | `pnpm registry`, in the check |
| The components in a README, and the entries of a package's README | `components-order.ts`, and `exports` of the package                               | `pnpm docs:check --update`                           | `pnpm docs:check`             |

## Commands

| Command                               | Does                                                                                                                     |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `pnpm check`                          | Everything below, as CI runs it. Run it before every commit.                                                             |
| `pnpm registry`                       | Compares the two modules of the site that name every component with what is on disk. `--update` writes them.             |
| `pnpm build`                          | Builds each package with tsdown, which also checks what it packs.                                                        |
| `pnpm api`                            | Compares each package's public API with `api/`. `--update` writes.                                                       |
| `pnpm directives`                     | Checks that each built module kept the `"use client"` of its source.                                                     |
| `pnpm packed`                         | Packs the packages, and checks them in two hosts outside the workspace, as an app installs them ([below](#packed)).      |
| `pnpm test`                           | Every test, once: the packages' on vitest, then the tools'.                                                              |
| `pnpm exec vitest run <file or name>` | The tests of the files that match, or of one project (`--project`).                                                      |
| `pnpm test:watch`                     | The packages' tests again on each change.                                                                                |
| `pnpm test:changed`                   | The tests that the uncommitted changes can affect.                                                                       |
| `pnpm test:tools`                     | The tests of `scripts/` and `tooling/`, on `node:test`.                                                                  |
| `pnpm test:browser`                   | Builds, then drives the site in a real browser: Chromium, or each engine that `ENGINES` names. Not part of `pnpm check`. |
| `pnpm site`                           | Builds, then serves the site at `http://localhost:4318`.                                                                 |
| `pnpm docs:check`                     | Checks the Markdown files. `--update` writes each page's examples and props, and each README's lists, from the sources.  |
| `pnpm typecheck`                      | Typechecks the scripts, the tooling and each package.                                                                    |
| `pnpm lint`                           | Lints everything with oxlint.                                                                                            |
| `pnpm format:check`                   | Checks formatting. `pnpm format` fixes it.                                                                               |
| `pnpm changeset`                      | Writes the note of a change ([Releasing](releasing.md)).                                                                 |
| `pnpm release:version`                | Applies the changesets: sets each package's version and writes its changelog ([Releasing](releasing.md#publish)).        |
| `pnpm release:pack`                   | Packs what the release workflow publishes for a tag, and fails unless each package is at that version.                   |

`pnpm exec vitest related <source file> --run` runs the tests that
import a source file.

### Packed

`pnpm packed` packs each package as it is built, and checks the tarballs
in two hosts outside the workspace:

- One with a flat `node_modules`, as npm lays one out: the packages
  unpacked beside what they import.
- One that installs the React package's tarball with pnpm, beside React,
  Tailwind and TypeScript at the versions of the workspace. pnpm writes
  `workspace:*` as a version and links each package into a folder of its
  own, where it finds only what its manifest names.

In each, the host's Tailwind must read every class of every recipe, in
the built modules alone. In the second, TypeScript must compile a module
that imports three components by their subpaths, resolved as a bundler
does, and must refuse a variant that the library does not have.

The second host is installed with `--prefer-offline`: from pnpm's store
where it holds every package and what the registry says of each, with no
network, and from the registry where it does not. It has no lockfile, so
it keeps the workspace's `minimumReleaseAge`.

## Tests

A test is worth having when it fails for one reason: what it guards
broke. So the tests are kept fast, so that they are run, and kept from
failing for any other reason, so that a failure is believed.

There are three layers. Put a test in the lowest one that can hold it.

| Layer   | Runs in                           | For                                                                                                               | Files                                                     |
| ------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Unit    | Node.js, no page                  | Recipes, themes, color math, anything that takes its inputs as arguments                                          | `packages/core/src/**/*.test.ts`                          |
| DOM     | jsdom, a page for each file       | Components and utilities on the DOM, with Testing Library: what a press, a key, a prop does                       | `packages/react/src/**/*.test.tsx`                        |
| Browser | A real browser, on the built site | What only a browser computes: the colors a theme gives, sizes, the focus ring, hover, a press, forced colors, axe | `apps/site/browser/*.test.ts`, run by `pnpm test:browser` |

The first two are projects of the root `vitest.config.ts`, each made by
a preset of `tooling/vitest-config`: `unit` or `dom`. A new group of
tests is one more line there. They run the sources of the core, not its
last build. The scripts and the tooling test themselves on `node:test`,
which needs no build (`pnpm test:tools`).

The browser tests run on Playwright against the built site, so against
what an app installs: the built packages, and the stylesheet that the
site's own Tailwind writes. The site is built by Next.js, so every case
is drawn on a server first and then hydrated, as an app on Next.js draws
it. They are not part of `pnpm check`: CI
runs them in a job of their own, beside it. They take the same rules as
the others: no retry, no sleep, and an assertion that waits for what it
asserts. A test that walks many cases or pages loads them in a few tabs
(`readOnEach`), takes a part of them where all are too many, and is given three times the time of another
(`test.slow()`), which Firefox and WebKit need most of on a machine of
two cores. A test that fails leaves its trace in
`apps/site/test-results`, which CI keeps for three days.

They run in three engines, as Playwright builds them: Chromium, WebKit
and Firefox. Each runs the tests at a desktop's size with a fine
pointer. Chromium and WebKit also run those whose title says `@coarse`,
as a phone 320 px wide with a finger: Chromium with a touch screen, and
WebKit with the profile of an iPhone, where the query of a coarse
pointer holds.

`pnpm test:browser` drives Chromium alone, so that a run while working
stays short: WebKit and Firefox each take nearly twice as long, and the
three together more than four times. `ENGINES` names others, with a comma between two, or `all`:

```sh
ENGINES=webkit pnpm test:browser
ENGINES=chromium,firefox pnpm test:browser
ENGINES=all pnpm test:browser
```

CI drives each engine, in jobs of its own ([CI](#ci)): a fault that one
engine alone shows is found there, when the run on a machine drove
Chromium only.

On a machine a run drives four browsers at once at most
(`LOCAL_WORKERS` of `playwright.config.ts`): with more, WebKit and
Firefox run out of memory before they run out of cores, and tests time
out. CI keeps Playwright's own count.

What differs from one engine to another is said once, in
`apps/site/browser/engines.ts`, and a test never names an engine
itself:

- **A value that engines write otherwise** has one pattern there: the
  typeface of a `font-family`, the time that reduced motion leaves.
- **The focus moves by `pressTab` and `pressShiftTab`.** WebKit on a Mac
  stops Tab at a field and passes a button by, as Safari does, and
  stops at each control with Option held. On Linux, where CI runs, it
  stops at each.
- **A press that must leave the focus on its button is made by the
  keyboard** (`locator.press("Enter")`): WebKit on a Mac gives a button
  that the pointer presses no focus, and on Linux it does.
- **A test is left out of an engine only for what the engine cannot do
  at all**, through `unableIn`, with the reason as a sentence:
  `grep -rn "unableIn(\|forceColors(" apps/site/browser` lists each.
  Today that is one thing: WebKit forces no color, so the tests of what
  forced colors do to an edge or a fill ask through `forceColors`.
  [Browser support](guides/browser-support.md#what-is-tested) says so
  to who uses the library: the two change together.

### What keeps the tests fast

- **One process.** Every project runs in one vitest, on one Vite server,
  so starting up is paid once however many packages there are.
- **No page unless the test needs one.** A page for each file is what a
  DOM test pays most for. A recipe, a contrast or a parser is tested
  without one.
- **The files of a unit project share one module graph** (`isolate:
false`), so a module is evaluated once for all of them. This forbids
  one thing: a module that keeps state which a test changes. Pass state
  in, or keep the test in the DOM layer, whose files are isolated.
- **Nothing waits in real time.** Code that depends on time runs on
  faked timers, which the test advances ([below](#what-keeps-a-test-from-flaking)).
- **No coverage and no browser in the default run.**
- **A slow test is reported, not failed.** A test over the threshold in
  the presets is listed as slow in the run. A time limit would fail on a
  busy machine for no fault of the test, so the default timeout stands.
- **Only what changed, while working**: `pnpm test:changed`, or one file
  by name.

### What keeps a test from flaking

Each rule names what keeps it. `tooling/vitest-config/guards.test.ts`
proves each guard by running a test written to trip it.

| Rule                                                                                                                                          | Kept by                                                                                                             |
| --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| A test that fails is never run again: one that passes on a second try has a cause to find                                                     | `retry: 0` in the presets                                                                                           |
| Files and tests run in another order on each run, and the run prints the seed that repeats it                                                 | `sequence.shuffle` in the presets; replay with `--sequence.seed=<seed>`                                             |
| Each test starts from the real functions, globals, environment variables and timers                                                           | `restoreMocks`, `unstubGlobals`, `unstubEnvs` in the presets; `setup/guards`                                        |
| Each DOM test starts on an empty page, with empty storage                                                                                     | `setup/dom`                                                                                                         |
| A test with no assertion fails                                                                                                                | `expect.requireAssertions` in the presets                                                                           |
| A run that finds no test fails, so a wrong path or filter is seen                                                                             | `passWithNoTests: false`                                                                                            |
| A test that logs an error or a warning fails, unless it expects it with `expectLogged`                                                        | `setup/guards`, with `@gom/vitest-config/log`                                                                       |
| A state update that no `act` wraps fails the test, instead of landing some time later                                                         | `setup/dom`, which turns on React's warning; the rule above catches it                                              |
| A test that reaches for the network fails, even when the code catches the error                                                               | `setup/guards`, for `fetch`, `XMLHttpRequest`, `WebSocket` and `EventSource`. A test that needs one stubs it itself |
| A test never sleeps: time is faked, and a person's actions and Testing Library's waits advance it                                             | `setupUser` of `@gom/vitest-config/user`; `setup/dom`; oxlint `no-restricted-globals` on timers in a test           |
| No test is left focused or skipped                                                                                                            | oxlint `vitest/no-focused-tests` and `vitest/no-disabled-tests`                                                     |
| No snapshot of markup or of classes: it fails for any change and is updated unread                                                            | oxlint `vitest/no-restricted-matchers`                                                                              |
| No time limit stands in for a speed check                                                                                                     | The default timeout, and the slow-test threshold in the presets                                                     |
| A browser test fails when its page logs an error or a warning, or throws: so does a page that the browser does not draw as the server drew it | The `test` of `apps/site/browser/site.ts`, which every browser test is written with, over `logOf` of `page-log.ts`  |
| The rules of axe are asked once what fades in has appeared: axe reads a color through the opacity of what is appearing                        | `violationsOf` of `apps/site/browser/site.ts`, the one way a browser test asks axe                                  |

### Writing a test

- **Find things as a person does**: by role and name
  (`getByRole("button", { name: "Lưu" })`), never by class or test id.
- **Wait for what appears with `findBy…`**, never with a loop or a
  delay. Under faked timers it advances the faked clock.
- **One person for each test**: `const user = setupUser()` before
  rendering, then `await user.click(…)`.
- **Variants are one table** (`it.each`), with a row for each case of
  the [checklist](foundations/checklist.md) that applies. A case left out
  is named, with why.
- **Assert exactly**: the class, the role, the count, the text.
- **Text is Vietnamese** wherever a test has words of its own. A test
  of an example reads the example's words, which are English.
- **A helper has one copy**: one that a second file needs moves to the
  package's shared folder, and one that a second package needs to
  `tooling/vitest-config` ([Shared modules](#shared-modules)).
- **Prove it**: break the line the test guards, see the test fail, and
  restore it. There is no mutation tool.

### What checks a component's styles

- **Cases.** Each component has `<name>.cases.tsx` in its folder: its named
  cases, in the order they are shown, each made with `caseOf(name, what
it draws)`, or with `exampleOf` when it is an example of the docs. A case imports its component as an app does, by the
  package's own path. The site draws each one under a stable address,
  `/teal/cases/button/primary?scheme=dark`, and the cases of each
  component on one page, `/teal/cases/button`, to which `/teal/cases`
  leads. That page only names the cases of a component that needs the
  width of a page, a data table, and the tests read each of those on its
  own page. A case of what covers the page, a
  dialog or a sheet, draws the button that opens it, and its contract
  test presses that button. The cases are the one source for the site
  and for the browser tests, so a state that is drawn is a state that is
  tested, and a second binding is checked by the same tests. Storybook
  would draw them too, but it is a large dependency with its own build,
  configuration and story format, which differs for each framework, and
  its stories would reach the tests only through an adapter.
- **Examples.** A case that shows how an app uses a component is an
  example: a file of its own, `<component>/examples/<name>.tsx`, written
  as an app writes it, which the cases file draws under that name with
  `exampleOf`. Where there are too many examples for one file to import, a
  module of cases beside it draws some, and the cases file still names
  them: the site reads the names there. Its words are English, as the
  docs are, where a case made with `caseOf` has them in Vietnamese
  ([Vietnamese](foundations/language.md#vietnamese)). The component's page shows it
  running above its code ([The site](#the-site)).
- **Contract.** `apps/site/browser/<name>.test.ts` drives the cases of
  one component: names and roles, the keyboard, focus, and what the
  browser computes for each state. `cases.test.ts` holds what every case
  of every component must meet: the rules of axe, 320 px with no
  horizontal scroll, and 44 px on a coarse pointer. The page of one case
  has a heading that no eye sees, so that the rules of axe hold on it
  with a menu open. A second binding passes the same tests.
- **Recipes.** `recipes.test.ts` of the core checks every recipe that a
  module of the core exports, read from the disk (`every-recipe.ts`), and
  fails for one that a module defines and does not export. For each it checks, over every selection of
  its variants, that no two classes of an element set one CSS property
  and that Tailwind knows every class but a mark for the variants of
  others, such as `group` (`recipe-conflicts.ts`). Two classes that
  Tailwind composes are one place, since either may win to the same
  effect: a transition with its duration and its easing, a shadow with
  a ring, a move on each axis, the stops of a gradient. The check reads
  that in the CSS that Tailwind writes (`composing.ts`). It compares
  two classes only when their variants are written alike, so
  `hover:bg-accent` beside `aria-pressed:bg-primary/10` passes, though
  a button can be both at once: which of the two wins there is the
  stylesheet's order, and nothing checks it. The test also checks that a
  token is given only an opacity whose contrast the themes are
  measured at, whatever it colors (`theme-checks.ts`), that no shadow is
  one of Tailwind's own ([Elevation](foundations/elevation.md)), and that a
  transition names only a transform, an opacity or a color, but for the
  width of a sidebar (`motion-checks.ts`). `rings.test.ts` reads, from the same
  classes, each ground that a focus ring is drawn on, and fails for one
  whose pair with `ring` the themes are not measured at
  (`ring-checks.ts`): a ring that stands away from its part is on the
  fill of the part that holds it, and one inside its edge on its part's
  own. Which part holds which is not in the classes, so
  `ring-holders.ts` states it for each part that draws a ring, and the
  test fails for a ring it leaves out. Nothing checks that what it
  states is how a binding nests the parts, and a component that an app
  puts inside another, a button in a banner, is not seen. `styles.test.ts` reads the keyframes
  of the stylesheet: each sets a transform or an opacity alone, but for the
  two of an accordion, which set a height.
- **Themes.** `themes.test.ts` reads every file of `packages/core/themes`:
  each gives every color token a color in both schemes, each color is one
  that sRGB holds, and each pair meets its contrast (`theme-checks.ts`,
  over the pairs that `pairings.ts` lists). A color written with an
  alpha is measured as the page blends it over what it is drawn on, and
  is a fault only of a token that something is measured on.
- **Sources.** `sources.test.ts` reads the sources of every package: none
  writes a color that is no token, and none writes `dark:`.

Screenshots, and these checks as a package for an app's own recipes and
theme, are [planned](#planned).

## The site

One app, `apps/site`, on Next.js, draws the docs and each case alone: it
is what a person reads, and what the browser tests drive.

- **One copy of the words.** A page of the site is a Markdown file of
  `docs`, read as MDX by `@next/mdx`. The same file is what a reader of
  the repository opens, and what the plain Markdown for an agent is
  written from.
- **One copy of an example.** What a page holds of the sources, the code
  of an example, a module that examples import, in
  `<Source name="data-table/words">`, and the props of a component, is
  text written from them: `pnpm docs:check` fails when either differs,
  and `--update` writes them. Examples written by hand in the docs,
  beside the cases that drew the same things, would have been a second
  copy.
- **Drawn on a server first.** Every page is rendered on the server when
  the site is built, then hydrated. An app on Next.js renders its
  components on a server too, so each case meets here what such an app
  does to it, and the browser tests drive that.
- **A theme is an address**, `/teal/…`, `/jade/…` or `/violet/…`, whose
  document holds the theme's file as the library ships it. The scheme is
  set by a script before the first paint.
- **Three parts**, each with a navigation of its own beside the page:
  the docs, the components, each group under its heading, and, apart,
  what whoever changes the library reads, with the way to every case.
  The sheet of a narrow screen lists them all.
- **Every page is a file.** Nothing on the site needs a server once it
  is built: an address that leads nowhere is one page, the search reads
  an index written by the build, and each page of the docs is also
  served as plain Markdown, listed in `llms.txt`, and that of a component
  as two files, its guide and its spec.
- **The library's own host.** Its header, its navigation and its
  switches are built from the components, and its layout draws the one
  `Toaster`, which every case and example of Toast shows its toasts in.
- **A showcase as well as a manual.** The first page puts the
  components to work in panels that a reader uses and re-themes, the
  overview shows each component as a card (`/teal/components`), the page
  of every component has a playground whose controls are read from the
  component's own props, and a page of the foundations draws what it
  states: a color from the theme's file, a contrast by the core's own
  math and pairs, a state from the recipe's classes.
- `pnpm site` serves it on a machine. For GitHub Pages,
  `.github/workflows/pages.yml` builds it as files: `SITE_OUTPUT=export`
  writes them into `apps/site/out`, and `NEXT_PUBLIC_BASE_PATH=/gom`
  names the folder that Pages serves them from
  (`apps/site/next.config.ts`).
- **The public site is of the latest release**, so that it never shows
  what npm does not have. A release deploys it, and so does a correction
  of the docs between two releases
  ([The site](releasing.md#the-site)). What `main` holds is seen with
  `pnpm site`.
- **Who owns the site** is proven to a search engine by a `<meta>` on
  every page (`apps/site/src/site/verification.ts`), from a variable of
  the build: `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` or
  `YANDEX_SITE_VERIFICATION`. Each holds the `content` of the tag that
  the search engine gives, not the tag. For GitHub Pages each is a
  variable of the repository (Settings, Secrets and variables, Actions,
  Variables), read at the next deploy. One that is not set writes no
  tag.

What it costs:

- Next.js, `@next/mdx` with the packages it asks for (`@mdx-js/loader`,
  `@mdx-js/react`, `@types/mdx`), `remark-gfm` for tables, `shiki` for
  the colors of code, and `@tailwindcss/turbopack`: a second build
  beside the one that tests the packages.
- Next.js finds a page by its default export and reads its settings
  where they are declared, and hands a page its address as a promise:
  the lint rules that say otherwise are spared in the site's pages, each
  where its reason is written.

## Adding a component

A component is designed before it is built, and each step ends in
something that can be checked.

1. **Spec.** A page under `docs/components`, in two parts, which the
   site shows as two views. Its guide, in `<Guide>`: what it is for, its
   examples, its props, what the keyboard does. Its spec, in `<Spec>`:
   its parts, its states ([States](foundations/states.md)), each value
   it is drawn with, and the words it takes. Both stand in `<Views>`,
   under the lead and `<Import of="<name>">`, the line that imports it.
   A key of the keyboard is written as `<kbd>Tab</kbd>`. A component
   whose recipe has parts lists them in
   `<Anatomy of="<name>" example="…">`: a table of each part, with what
   an app writes for it, its element and what it is, then the code that
   writes them. The site draws a picture of the example, which answers
   no press, with a number beside each part, and `pnpm docs:check` fails for a part of the recipe that the
   table leaves out. It fails too for a page that lacks one of the
   sections that every component has, or has them in another order
   (`SECTIONS` in `scripts/docs/components.ts`). A component that floats,
   or that a phone hides behind a button, is drawn from its recipe
   (`apps/site/src/specimens/specimens.tsx`), and a browser test keeps
   the parts of one that floats in the classes of a real one. One whose
   example lacks parts that another state or a wider screen has is drawn
   with them (`complete.tsx`, beside it): a browser test counts the parts
   that have a number, on a phone too, and the list names the rest as not
   numbered. The guide holds the rules of
   its use in `<Rules>`: a `<Do example="…">` and a
   `<Dont example="…">`, each an example over a sentence that starts
   with **Do** or **Don't**. What not to do is an example too, in
   `<name>/examples`, so it is drawn and tested as any other. The card
   is a picture too: an example that shows what its rule is about only
   once it is pressed, or on a wide screen, is drawn open in
   `apps/site/src/specimens/stills.tsx`.

   The pages are written alike, so that a reader finds the same thing in
   the same place on each. Usage starts with the shortest code that
   works, then says what to know of it. A heading under Examples draws
   one, where it says something to see that no other example of the page
   shows. Where a page has the props of several things, each stands under
   "Props of" and its name. Every prop that an app can give has a row: a
   rule that ties two props together, `type Props = Base & Rule`, names
   only those that `Base` declares, which `pnpm docs:check` keeps.

2. **Drawing.** The maintainer approves a drawing of it, in each theme
   and scheme: plain HTML and CSS, made to be looked at once. It is not
   kept in the repository: once the component is built, its cases on the
   site are what is tested, and a drawing kept beside them would drift.
3. **Recipe**, in the core, in a folder of its own, with its test. The
   recipes' test checks it from the day its module exports it.
4. **Binding**, in a folder of its own, with its cases and its examples.
5. **Tests**: behavior, accessibility and keyboard.
6. **Site**: its place in the navigation, a line of
   `components-order.ts`, then `pnpm registry --update`, which writes
   its cases and its page into the site, and its playground, which the
   page of every component has: a browser test fails for one without.
7. **Baseline**: its cases on the site, compared with the approved
   drawing side by side, part by part, before the drawing is thrown
   away.
8. **API**: the diff of `api/<package>.d.ts`, read, and
   `pnpm docs:check --update`, which writes the page's examples, its
   props and its import from the sources, and the lists of the READMEs.
9. **Changeset**: the note of what users notice
   ([Releasing](releasing.md#note-a-change)).

It is done when it meets the [checklist](foundations/checklist.md).

### Adding an icon

An icon is a module of its own, `packages/react/src/icons/<name>.tsx`,
which draws its shapes in `IconFrame` as
[Icons](guides/icons.md#other-icons) says. Its doc comment is one line,
what it shows and then what it stands for, which the page of the icons
holds.

1. Draw it at 16 px first, and look at it at 14, 16, 20 and 24 px beside
   the others. The maintainer approves the drawing.
2. Add its entry in `exports` of `packages/react/package.json`,
   `./icons/<name>`. The icons' test fails for a module with no entry.
3. Name it in a group of `apps/site/src/icons/icon-groups.ts`, with the
   other words that a person may look for it by. `pnpm registry` fails for
   an icon that no group names.
4. Run `pnpm registry --update`, `pnpm build`, `pnpm api --update` and
   `pnpm docs:check --update`, and read the diff.
5. Write a changeset.

### The files of a component

What a component named `<name>` adds:

| File                                               | Holds                                                                          |
| -------------------------------------------------- | ------------------------------------------------------------------------------ |
| `docs/components/<name>.md`                        | Its page                                                                       |
| `packages/core/src/<name>/<name>.ts`               | Its recipe, which the core exports as `@lynstack/gom-core/<name>`              |
| `packages/core/src/<name>/<name>.test.ts`          | The test of its recipe                                                         |
| `packages/react/src/<name>/<name>.tsx`             | The component, with a module beside it for each part it is made of             |
| `packages/react/src/<name>/<name>.entry.ts`        | What an app imports, unless the component is one module with no `"use client"` |
| `packages/react/src/<name>/<name>.cases.tsx`       | Its cases                                                                      |
| `packages/react/src/<name>/examples/<example>.tsx` | An example, a file for each                                                    |
| `packages/react/src/<name>/<name>.test.tsx`        | Its test on the DOM                                                            |
| `apps/site/browser/<name>.test.ts`                 | Its contract test, in a browser                                                |

What it edits by hand:

| File                                            | For                                                                                                                                                                                                                                                                                                      |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/core/package.json`                    | Its entry in `exports`                                                                                                                                                                                                                                                                                   |
| `packages/react/package.json`                   | Its entry in `exports`                                                                                                                                                                                                                                                                                   |
| `apps/site/src/docs/groups/components-order.ts` | Its place in the navigation                                                                                                                                                                                                                                                                              |
| `packages/react/src/shared/ark-names.ts`        | The names of its parts, when its recipe has parts: `control-ark-names.ts` for a control with words, `typed-ark-names.ts` for a field that is typed in, `button-ark-names.ts` for a set of buttons, `feedback-ark-names.ts` for what tells the user something, `display-ark-names.ts` for what only shows |
| `packages/core/src/checks/ring-holders.ts`      | The parts that hold one that draws a focus ring, when it has one                                                                                                                                                                                                                                         |
| `.oxlintrc.json`                                | The type of its props, in the list of the rule on read-only parameters, when they are those of its element                                                                                                                                                                                               |

What a command writes, to be read in the diff: `api/gom-core.d.ts` and
`api/gom-react.d.ts` (`pnpm api --update`), the two modules of the site
that name every component (`pnpm registry --update`), and the page's
examples, props and import with the lists of the READMEs
(`pnpm docs:check --update`). `pnpm check` fails while one of them is not
what the sources say. A component that floats, or that shows less on a
phone, is also drawn for its anatomy, in `apps/site/src/specimens`.

## Shared modules

What several components, tests or scripts need has one module, and one
copy. Look here before you write a helper: the second user of a
mechanism moves it into the folder of its kind, with its tests, and adds
its row. Each path is a link, so `pnpm docs:check` fails for a row whose
module has moved or gone. Nothing checks that a new module has a row.

### For a test

`tooling/vitest-config`, which a test imports as `@gom/vitest-config/…`
([its README](../tooling/vitest-config/README.md)), and `tooling/lint`.
[Tests](#tests) has the rules that they keep.

| What you need                                                                               | Where                                                                                                             |
| ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| How a group of tests runs, in Node.js or on a page: one more line of `vitest.config.ts`     | `unit`, `dom` and `ROOT_OPTIONS` of [`index.ts`](../tooling/vitest-config/index.ts)                               |
| What makes each test start clean, and fails it for a log or a call to the network           | [`setup/guards.ts`](../tooling/vitest-config/setup/guards.ts)                                                     |
| An empty page after each test, Testing Library's matchers, and what jsdom has no layout for | [`setup/dom.ts`](../tooling/vitest-config/setup/dom.ts)                                                           |
| An error or a warning that a test expects                                                   | `expectLogged` of [`log.ts`](../tooling/vitest-config/log.ts)                                                     |
| The person who uses the page in a test, whose waits advance faked timers                    | `setupUser` of [`user.ts`](../tooling/vitest-config/user.ts)                                                      |
| A file that a test reads as text: a stylesheet, a theme, the sources of a package           | `readText` and `filesUnder` of [`files.ts`](../tooling/vitest-config/files.ts)                                    |
| Every module that the disk holds, loaded to check what each exports                         | `modulesAt` of [`modules.ts`](../tooling/vitest-config/modules.ts)                                                |
| Tailwind in a test: the CSS of some classes, with no file scanned                           | `compileTailwind` of [`tailwind.ts`](../tooling/vitest-config/tailwind.ts)                                        |
| The lint rules of the tests that run on vitest                                              | [`oxlint.json`](../tooling/vitest-config/oxlint.json)                                                             |
| The proof of each guard: a test written to trip it                                          | [`guards.test.ts`](../tooling/vitest-config/guards.test.ts), over [`fixtures`](../tooling/vitest-config/fixtures) |
| The lint rules of the files that hold JSX                                                   | [`tooling/lint/react.json`](../tooling/lint/react.json)                                                           |

### The checks of the core

`packages/core/src/checks`: what the repository runs on itself.
[What checks a component's styles](#what-checks-a-components-styles)
says what each test holds.

| What you need                                                                                                          | Where                                                                                                                                                                                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Every recipe that the modules on disk export, so that no list names them                                               | `recipesIn` of [`every-recipe.ts`](../packages/core/src/checks/every-recipe.ts)                                                                                                                                                                                                                                                  |
| Whether a recipe sets each CSS property of an element in one place, and the classes, the parts and the CSS of a recipe | [`recipe-conflicts.ts`](../packages/core/src/checks/recipe-conflicts.ts)                                                                                                                                                                                                                                                         |
| Whether Tailwind composes two classes that declare one property                                                        | `composes` of [`composing.ts`](../packages/core/src/checks/composing.ts)                                                                                                                                                                                                                                                         |
| What the CSS that Tailwind writes holds of one class: its variants, its rules, what they declare                       | [`class-css.ts`](../packages/core/src/checks/class-css.ts)                                                                                                                                                                                                                                                                       |
| The properties that one declaration sets, so that a shorthand meets its longhand, and a physical name its logical one  | `longhandsOf` of [`longhands.ts`](../packages/core/src/checks/longhands.ts)                                                                                                                                                                                                                                                      |
| What a class may change over time, in a transition or in keyframes                                                     | [`motion-checks.ts`](../packages/core/src/checks/motion-checks.ts)                                                                                                                                                                                                                                                               |
| What a theme must hold, and the opacity of a token that no pairing measures                                            | [`theme-checks.ts`](../packages/core/src/checks/theme-checks.ts)                                                                                                                                                                                                                                                                 |
| The pairs of color tokens that are drawn together, each with the least contrast it must have                           | [`pairings.ts`](../packages/core/src/checks/pairings.ts)                                                                                                                                                                                                                                                                         |
| The ground that a focus ring is drawn on, and whether the themes measure the ring there                                | `ringFaults` of [`ring-checks.ts`](../packages/core/src/checks/ring-checks.ts)                                                                                                                                                                                                                                                   |
| The parts that hold one that draws a focus ring, which the classes cannot say: written by hand                         | [`ring-holders.ts`](../packages/core/src/checks/ring-holders.ts)                                                                                                                                                                                                                                                                 |
| A raw color or a `dark:` in a source                                                                                   | [`raw-colors.ts`](../packages/core/src/checks/raw-colors.ts)                                                                                                                                                                                                                                                                     |
| The tests that run them, over every recipe, theme and source, and the stylesheet                                       | [`recipes.test.ts`](../packages/core/src/checks/recipes.test.ts), [`rings.test.ts`](../packages/core/src/checks/rings.test.ts), [`themes.test.ts`](../packages/core/src/checks/themes.test.ts), [`sources.test.ts`](../packages/core/src/checks/sources.test.ts), [`styles.test.ts`](../packages/core/src/checks/styles.test.ts) |

### The classes that recipes share

`packages/core/src/parts`, which a recipe imports as
`#src/parts/<file>`.

| What you need                                                                                                                                                                                      | Where                                                             |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| A control that is pressed, with the looks, the sizes and the words of a button: for a button, an icon button, a split button, a toggle button, and a part that is a button                         | [`button-parts.ts`](../packages/core/src/parts/button-parts.ts)   |
| A field: the frame of label, description and error around a control, the box that takes the typing, and the box that holds an input with what stands beside it                                     | [`field-parts.ts`](../packages/core/src/parts/field-parts.ts)     |
| A choice of a radio group, a checkbox or a switch: the line that takes the press, what is drawn for its input, the column of its words                                                             | [`choice-parts.ts`](../packages/core/src/parts/choice-parts.ts)   |
| What a dialog and a sheet share: the surface, the title line, the body, the actions                                                                                                                | [`dialog-parts.ts`](../packages/core/src/parts/dialog-parts.ts)   |
| A button that closes: a dialog's, a sheet's, a banner's                                                                                                                                            | [`close-parts.ts`](../packages/core/src/parts/close-parts.ts)     |
| What floats beside a control: the box of a menu and of a popover, the arrow of a popover and of a tooltip, the list of a select and of a combobox, and an item of a list that floats, a menu's too | [`float-parts.ts`](../packages/core/src/parts/float-parts.ts)     |
| The layer of what floats over the page, and that of the toasts                                                                                                                                     | [`layer.ts`](../packages/core/src/parts/layer.ts)                 |
| The colors of a variant that says what something means, for a badge and a banner                                                                                                                   | [`tone-parts.ts`](../packages/core/src/parts/tone-parts.ts)       |
| The page that is open, among the links that lead to others, and such a link hovered: for a pagination and a sidebar                                                                                | [`current-parts.ts`](../packages/core/src/parts/current-parts.ts) |
| What opens and closes in place, and makes room for itself in the page: what an item of an accordion holds, the pages under a row of a sidebar                                                      | [`grow-parts.ts`](../packages/core/src/parts/grow-parts.ts)       |

### The utilities of the core

Each an entry of the core (`@lynstack/gom-core/<name>`): the color
math, and plain TypeScript on the DOM, which a binding adapts to its
framework.

| What you need                                                                                                      | Where                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A change of status said to a screen reader                                                                         | [`announce.ts`](../packages/core/src/announce/announce.ts)                                                                                                                                                                                    |
| A text written to the clipboard, which may still be on its way                                                     | `copyText` of [`clipboard.ts`](../packages/core/src/clipboard/clipboard.ts)                                                                                                                                                                   |
| A contrast, a color laid over another, whether sRGB holds a color                                                  | [`color.ts`](../packages/core/src/color/color.ts), with [`oklch.ts`](../packages/core/src/color/oklch.ts), which reads `oklch()`                                                                                                              |
| The focus that something takes when what had it has left the page                                                  | `takeLostFocus` of [`focus.ts`](../packages/core/src/focus/focus.ts)                                                                                                                                                                          |
| Files dropped on a part of the page or on the whole of it, and which files are allowed, dropped or chosen          | `takeDroppedFiles` and `tellFiles` of [`file-drop.ts`](../packages/core/src/file-drop/file-drop.ts), with [`file-rules.ts`](../packages/core/src/file-drop/file-rules.ts), which sorts them with no page                                      |
| One stop of Tab for a row of tools, and the arrows that move in it                                                 | `roveFocus` of [`roving-focus.ts`](../packages/core/src/roving-focus/roving-focus.ts), with [`roving-moves.ts`](../packages/core/src/roving-focus/roving-moves.ts), which decides where the focus goes with no page                           |
| Whether a part scrolls and holds nothing that takes the focus, so that it must take it itself                      | `scrollsUnreached` of [`scroll.ts`](../packages/core/src/scroll/scroll.ts)                                                                                                                                                                    |
| What Tab stops at inside a part of the page, in its order                                                          | `tabStopsOf` of [`scroll.ts`](../packages/core/src/scroll/scroll.ts)                                                                                                                                                                          |
| Where what the user types is found in a text, whatever its marks and capitals, and a text in parts, matched or not | `placeOf`, `answerOf` and `partsOf` of [`text-match.ts`](../packages/core/src/text-match/text-match.ts), with `withoutMarks` of [`without-marks.ts`](../packages/core/src/text-match/without-marks.ts), which takes the diacritics off a text |
| Whether an element is drawn, or a style keeps it out of the page                                                   | `isDrawn` of [`drawn.ts`](../packages/core/src/scroll/drawn.ts)                                                                                                                                                                               |

### What the components share

`packages/react/src/shared`, which a component imports as
`#src/shared/<file>`.

| What you need                                                                                                                                                     | Where                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A case of a component, in Vietnamese, and an example, in English                                                                                                  | `caseOf` and `exampleOf` of [`cases.ts`](../packages/react/src/shared/cases.ts)                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| The names that the parts of each recipe may have: Ark UI's, and our own where it has none                                                                         | [`ark-names.ts`](../packages/react/src/shared/ark-names.ts), and [`control-ark-names.ts`](../packages/react/src/shared/control-ark-names.ts) for a control that comes with its words, [`typed-ark-names.ts`](../packages/react/src/shared/typed-ark-names.ts) for a field that is typed in, [`button-ark-names.ts`](../packages/react/src/shared/button-ark-names.ts) for a set of buttons; [`parts.test.tsx`](../packages/react/src/shared/parts.test.tsx) holds them against every recipe that an entry hands on |
| Whether the page carries each part by its name, in `data-part`: what a component's test asks                                                                      | `unnamedParts` of [`unnamed-parts.ts`](../packages/react/src/shared/unnamed-parts.ts)                                                                                                                                                                                                                                                                                                                                                                                                                              |
| The `data-*` attributes that an app gives a component, written under the component's own                                                                          | `dataAttributesOf` of [`data-attributes.ts`](../packages/react/src/shared/data-attributes.ts)                                                                                                                                                                                                                                                                                                                                                                                                                      |
| The element of a part of Ark UI, which keeps the app's data attributes under Ark UI's                                                                             | `PartRoot` of [`part-root.tsx`](../packages/react/src/shared/part-root.tsx)                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| The ids that an app gives the parts of one component, as Ark UI asks for them                                                                                     | `useGivenIds`, `useGivenId` and `createGivenIds` of [`given-ids.ts`](../packages/react/src/shared/given-ids.ts)                                                                                                                                                                                                                                                                                                                                                                                                    |
| The column of label, description and error around a control that takes typing, and what stands in it, for a control whose column a part of Ark UI draws           | `FieldFrame` of [`field-frame.tsx`](../packages/react/src/shared/field-frame.tsx), and `FieldWords` of [`field-words.tsx`](../packages/react/src/shared/field-words.tsx)                                                                                                                                                                                                                                                                                                                                           |
| The box of a field that holds its input beside an icon, a prefix, a suffix and buttons                                                                            | `BesideInput` of [`beside-input.tsx`](../packages/react/src/shared/beside-input.tsx)                                                                                                                                                                                                                                                                                                                                                                                                                               |
| The ids of a field: its control's, and those of what names and describes it                                                                                       | [`field-ids.ts`](../packages/react/src/shared/field-ids.ts)                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| What the user typed, marked in the label of an item                                                                                                               | `MatchedText` of [`matched-text.tsx`](../packages/react/src/shared/matched-text.tsx)                                                                                                                                                                                                                                                                                                                                                                                                                               |
| The text typed in what searches a list, and what it found, said to a screen reader                                                                                | `useQuery` of [`typed-query.ts`](../packages/react/src/shared/typed-query.ts), and `useResultsSaid` of [`results-said.ts`](../packages/react/src/shared/results-said.ts)                                                                                                                                                                                                                                                                                                                                           |
| The list of a combobox inside its panel, with what Ark UI says of it                                                                                              | `sharedOut` of [`list-in-panel.ts`](../packages/react/src/shared/list-in-panel.ts)                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Whether a press on a link asks the browser for another tab, and not the app                                                                                       | `asksTheBrowser` of [`asks-the-browser.ts`](../packages/react/src/shared/asks-the-browser.ts)                                                                                                                                                                                                                                                                                                                                                                                                                      |
| What a press on a link does where the router of the app follows it                                                                                                | `followBy` of [`follow.ts`](../packages/react/src/shared/follow.ts)                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| The options of a list that may stand in groups: whether an entry is a group, and every option of the list                                                         | `isGroup` and `optionsIn` of [`option-groups.ts`](../packages/react/src/shared/option-groups.ts)                                                                                                                                                                                                                                                                                                                                                                                                                   |
| The `<fieldset>` of a group of radio buttons or of checkboxes, with its label, its description and its error                                                      | `GroupFieldset` of [`group-fieldset.tsx`](../packages/react/src/shared/group-fieldset.tsx)                                                                                                                                                                                                                                                                                                                                                                                                                         |
| The native input of a checkbox, which a press with Shift tells of, and the box that is drawn for it: for a checkbox with its words, and for one that fills a cell | `CheckboxInput` of [`checkbox-input.tsx`](../packages/react/src/shared/checkbox-input.tsx), and `CheckboxBox` of [`checkbox-box.tsx`](../packages/react/src/shared/checkbox-box.tsx)                                                                                                                                                                                                                                                                                                                               |
| The words beside the input of a switch or of a checkbox                                                                                                           | `ControlWords` of [`control-words.tsx`](../packages/react/src/shared/control-words.tsx)                                                                                                                                                                                                                                                                                                                                                                                                                            |
| One switch: its words, its native input and its track, alone or as a row of an accordion                                                                          | `SwitchLine` of [`switch-line.tsx`](../packages/react/src/shared/switch-line.tsx), and `SWITCH_LINE` of [`switch-parts.ts`](../packages/core/src/parts/switch-parts.ts)                                                                                                                                                                                                                                                                                                                                            |
| What the radio buttons of a group tell the app on a change: the value, in the app's own type                                                                      | `choiceTeller` of [`radio-value.ts`](../packages/react/src/shared/radio-value.ts)                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| What an arrow key does at an end of a group of radio buttons, where WebKit stops: it goes round to the other end                                                  | `goRoundByKey` of [`radio-ends.ts`](../packages/react/src/shared/radio-ends.ts)                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| The `tabindex` of a row that scrolls and holds stops of Tab of its own, which Firefox would stop at                                                               | `NO_STOP` of [`no-stop.ts`](../packages/react/src/shared/no-stop.ts)                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| The control of a group that Tab reaches first, which takes the group's `ref` and `id`                                                                             | `firstReached` and `radioReached` of [`reached.ts`](../packages/react/src/shared/reached.ts)                                                                                                                                                                                                                                                                                                                                                                                                                       |
| What a control that holds text does with a change: the app's `onChange`, then `onValueChange`                                                                     | `tellChange` of [`tell-change.ts`](../packages/react/src/shared/tell-change.ts)                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| The press that a busy control ignores                                                                                                                             | `ignorePress` of [`ignore-press.ts`](../packages/react/src/shared/ignore-press.ts)                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| A part that scrolls, up and down or sideways, and takes the focus while it holds no control, with a name where it is given one                                    | `ScrollBody` of [`scroll-body.tsx`](../packages/react/src/shared/scroll-body.tsx)                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Whether a draw takes over what the server drew, which is neither said nor given the focus                                                                         | `useTakenOver` of [`taken-over.ts`](../packages/react/src/shared/taken-over.ts)                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Whether the screen is 640 px wide or more, asked as something is about to float                                                                                   | `isWideScreen` of [`wide-screen.ts`](../packages/react/src/shared/wide-screen.ts)                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| A popover, or a sheet, for a component that hands on all the props its app gave                                                                                   | `PopoverAt` of [`popover-at.tsx`](../packages/react/src/popover/popover-at.tsx), and `SheetGiven` of [`sheet-given.tsx`](../packages/react/src/sheet/sheet-given.tsx)                                                                                                                                                                                                                                                                                                                                              |
| A warning in development for a component used in a way that shows nothing                                                                                         | `warnInDevelopment` of [`dev-warning.ts`](../packages/react/src/shared/dev-warning.ts); [`trigger-taken.ts`](../packages/react/src/shared/trigger-taken.ts) for a menu or a popover that does not find its button                                                                                                                                                                                                                                                                                                  |
| What the announcer said to a screen reader, as a test reads it                                                                                                    | `said` of [`said.ts`](../packages/react/src/shared/said.ts)                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| The box of a tooltip, which an icon button, a toggle button, a copy button and the second button of a split button show their name in                             | `TooltipBox` of [`tooltip-box.tsx`](../packages/react/src/shared/tooltip-box.tsx), with [`tooltip-words.tsx`](../packages/react/src/shared/tooltip-words.tsx) and [`tooltip-content.tsx`](../packages/react/src/shared/tooltip-content.tsx), and its words with a shortcut, `namedKeys` of [`named-keys.tsx`](../packages/react/src/shared/named-keys.tsx)                                                                                                                                                         |
| A shape that several components draw: a cross, a check, a dash, an arrow                                                                                          | [`close-icon.tsx`](../packages/react/src/shared/close-icon.tsx), [`check-icon.tsx`](../packages/react/src/shared/check-icon.tsx), [`dash-icon.tsx`](../packages/react/src/shared/dash-icon.tsx), [`arrow-icon.tsx`](../packages/react/src/shared/arrow-icon.tsx), [`down-icon.tsx`](../packages/react/src/shared/down-icon.tsx)                                                                                                                                                                                    |
| What every icon that an app imports is drawn in                                                                                                                   | `IconFrame` of [`icon-frame.tsx`](../packages/react/src/shared/icon-frame.tsx)                                                                                                                                                                                                                                                                                                                                                                                                                                     |

### What the site shares

`apps/site`: the first four rows are for a browser test, the rest for a
module of the site.

| What you need                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Where                                                                                                                                                                         |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A browser test (`test`), a page opened once every control answers (`open`), an overlay opened (`openOverlay`), the wait for what floats (`standsStill`), the rules of axe (`violationsOf`), a color or a tint as the browser computes it (`colorOf`, `tintOf`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | [`browser/site.ts`](../apps/site/browser/site.ts)                                                                                                                             |
| What differs from one engine to another: the key that moves the focus to the next control (`pressTab`, `pressShiftTab`), whether a press gives a button the focus (`pressGivesFocus`), the typeface and the time of reduced motion as any engine writes them (`TYPEFACE`, `NO_TIME`), a length to the part of a pixel that a box is placed by (`toPartOfPixel`), the element of a scroll bar (`hidesBarElement`), forced colors where the engine forces a color (`forceColors`) and the system's colors (`systemColorOf`), a checkbox checked by the keyboard once the browser held a form back, which Firefox covers with its message (`checkByKey`), and a test left out of an engine that cannot run it, with the reason (`unableIn`) | [`browser/engines.ts`](../apps/site/browser/engines.ts)                                                                                                                       |
| What a page logs that a test answers for, which fails a test of the site                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `logOf` of [`browser/page-log.ts`](../apps/site/browser/page-log.ts)                                                                                                          |
| A page of the docs in a browser test, many pages read a few tabs at a time (`readOnEach`), what the announcer said on a page, a clipboard that a test reads, and one that refuses                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | [`browser/pages.ts`](../apps/site/browser/pages.ts)                                                                                                                           |
| The site's name, where it is read, and an address that Next.js does not write (`addressOf`, `urlOf`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | [`site.ts`](../apps/site/src/site/site.ts)                                                                                                                                    |
| What a page says of itself to a search engine and to a shared link                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | `metadataOf` of [`metadata.ts`](../apps/site/src/site/metadata.ts)                                                                                                            |
| The parts of the site, each with a navigation of its own, and the address of a page                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `AREAS` of [`docs.ts`](../apps/site/src/docs/docs.ts)                                                                                                                         |
| The pages of the docs under each heading of the navigation, in their order                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | [`groups`](../apps/site/src/docs/groups)                                                                                                                                      |
| The order of the components on the site: the one list of them written by hand                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | [`components-order.ts`](../apps/site/src/docs/groups/components-order.ts)                                                                                                     |
| The groups of the icons on their page, and the other words that each is found by                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | [`icon-groups.ts`](../apps/site/src/icons/icon-groups.ts)                                                                                                                     |
| The cases and the pages of every component, which `pnpm registry --update` writes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | [`cases.generated.ts`](../apps/site/src/cases/cases.generated.ts), [`components.generated.ts`](../apps/site/src/docs/groups/components.generated.ts)                          |
| What a module reads of a page's Markdown: its title, what it says first, its headings, its anatomy, its icons                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | [`doc-source.ts`](../apps/site/src/docs/doc-source.ts)                                                                                                                        |
| Where a link of a page goes on the site                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `hrefOf` of [`doc-link.ts`](../apps/site/src/docs/doc-link.ts)                                                                                                                |
| What draws each element of a page of the docs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `proseOf` of [`prose.tsx`](../apps/site/src/docs/prose.tsx)                                                                                                                   |
| What draws each tag that a page writes: `<Example>`, `<Props>`, `<Import>`, `<Anatomy>`, `<Rules>`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | `tagsOf` of [`page-tags.tsx`](../apps/site/src/docs/page-tags.tsx)                                                                                                            |
| The two views of a component's page, its guide and its spec                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | [`views.tsx`](../apps/site/src/docs/views.tsx)                                                                                                                                |
| What stands under the lead of a component's page                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | [`import-strip.tsx`](../apps/site/src/docs/import-strip.tsx), from [`component-facts.ts`](../apps/site/src/docs/component-facts.ts)                                           |
| A rule of a component's use: what to do, or what not to                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | [`rule-card.tsx`](../apps/site/src/docs/rule-card.tsx)                                                                                                                        |
| A case drawn, an example drawn live over its code, and a component that draws a page, standing still                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | [`drawer.tsx`](../apps/site/src/cases/drawer.tsx), [`example.tsx`](../apps/site/src/cases/example.tsx), [`drawn.tsx`](../apps/site/src/cases/drawn.tsx)                       |
| The anatomy of a component, and where each number stands                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | [`anatomy.tsx`](../apps/site/src/anatomy/anatomy.tsx), [`anatomy-places.ts`](../apps/site/src/anatomy/anatomy-places.ts)                                                      |
| A component drawn for its anatomy or for a rule of its use, where its example shows too little: one that floats, one with every part in sight, and an example once open                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | [`specimens.tsx`](../apps/site/src/specimens/specimens.tsx), [`complete.tsx`](../apps/site/src/specimens/complete.tsx), [`stills.tsx`](../apps/site/src/specimens/stills.tsx) |
| A block of code, colored on the server, and what a button that copies does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | [`code-block.tsx`](../apps/site/src/code/code-block.tsx), [`highlight.ts`](../apps/site/src/code/highlight.ts), [`use-copy.ts`](../apps/site/src/code/use-copy.ts)            |
| A part that is wider than the screen, which scrolls within itself and takes the focus                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | `useReach` of [`use-reach.ts`](../apps/site/src/chrome/use-reach.ts)                                                                                                          |
| A field that filters what a page lists in groups, and says how many are left                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | [`group-filter.tsx`](../apps/site/src/filter/group-filter.tsx)                                                                                                                |
| An icon of the site                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | [`icons.tsx`](../apps/site/src/chrome/icons.tsx)                                                                                                                              |
| The themes, the stylesheet of one, the colors a theme is offered in, and the script that sets the scheme before the first paint                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | [`themes.ts`](../apps/site/src/theme/themes.ts), [`theme-looks.tsx`](../apps/site/src/theme/theme-looks.tsx), [`scheme.ts`](../apps/site/src/theme/scheme.ts)                 |
| The mark that the browser has taken over what the server drew, which a browser test waits for                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | [`ready-mark.tsx`](../apps/site/src/chrome/ready-mark.tsx)                                                                                                                    |
| What the search finds, and the list of the pages that a coding agent reads                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | [`search-index.ts`](../apps/site/src/search/search-index.ts), [`llms.ts`](../apps/site/src/docs/llms.ts)                                                                      |

### The scripts

`scripts`: a folder for each program, whose `main.ts` a command of
[Commands](#commands) runs, or `pnpm release:pack` for a release
([Publish](releasing.md#publish)), and `shared` for what several use.

| What you need                                                                                                                                | Where                                                                                                                                                                                                                                                                                                                         |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Where the repository keeps what belongs to one component: its recipe, its entry, its cases, its examples, its page                           | [`shared/layout.ts`](../scripts/shared/layout.ts)                                                                                                                                                                                                                                                                             |
| A file or a folder, read by its path from the root                                                                                           | [`shared/files.ts`](../scripts/shared/files.ts)                                                                                                                                                                                                                                                                               |
| The root, the folders of the packages, and the Markdown files                                                                                | [`shared/workspace.ts`](../scripts/shared/workspace.ts)                                                                                                                                                                                                                                                                       |
| The manifest of a package, and the tarball that `pnpm pack` writes of it                                                                     | [`shared/packages.ts`](../scripts/shared/packages.ts)                                                                                                                                                                                                                                                                         |
| Text as Prettier lays it out, for a script that writes a file                                                                                | `formattedAs` of [`shared/format.ts`](../scripts/shared/format.ts)                                                                                                                                                                                                                                                            |
| Whether a value is an object whose fields can be read by name                                                                                | `isRecord` of [`shared/json.ts`](../scripts/shared/json.ts)                                                                                                                                                                                                                                                                   |
| The public API of a package as one text                                                                                                      | [`api/declarations.ts`](../scripts/api/declarations.ts)                                                                                                                                                                                                                                                                       |
| Whether the build kept each `"use client"`, and whether an entry that has one hands on a recipe                                              | [`directives/directives.ts`](../scripts/directives/directives.ts)                                                                                                                                                                                                                                                             |
| The packed packages in a host with a flat `node_modules`, and in one that installs them with pnpm                                            | [`packed/host.ts`](../scripts/packed/host.ts), [`packed/installed.ts`](../scripts/packed/installed.ts)                                                                                                                                                                                                                        |
| What the Tailwind of a host must find in the packed packages, and what it reads of them                                                      | [`packed/classes.ts`](../scripts/packed/classes.ts), [`packed/read.ts`](../scripts/packed/read.ts)                                                                                                                                                                                                                            |
| The links and the headings of a Markdown file, and each link that leads nowhere                                                              | [`docs/markdown.ts`](../scripts/docs/markdown.ts), [`docs/links.ts`](../scripts/docs/links.ts)                                                                                                                                                                                                                                |
| What a page of the docs and a README may not name                                                                                            | [`docs/guides.ts`](../scripts/docs/guides.ts)                                                                                                                                                                                                                                                                                 |
| What a Markdown file holds of the sources: the code of an example, the props of a component, the line that imports it, the lists of a README | [`docs/generated.ts`](../scripts/docs/generated.ts), [`docs/props.ts`](../scripts/docs/props.ts), [`docs/components.ts`](../scripts/docs/components.ts), [`docs/lists.ts`](../scripts/docs/lists.ts), read by [`docs/sources.ts`](../scripts/docs/sources.ts) and compared by [`docs/sourced.ts`](../scripts/docs/sourced.ts) |
| What a page hands on to a list, a search or the skill: its words with no marks, what it says first, a list under a heading                   | [`docs/excerpts.ts`](../scripts/docs/excerpts.ts)                                                                                                                                                                                                                                                                             |
| A page of the docs as plain Markdown, its guide apart from its spec, for the site and for the package                                        | `plainPage` of [`docs/plain-pages.ts`](../scripts/docs/plain-pages.ts)                                                                                                                                                                                                                                                        |
| What the skill of the package holds of the docs, and whether the packed package has each page that it names                                  | [`docs/skill.ts`](../scripts/docs/skill.ts), [`packed/skill.ts`](../scripts/packed/skill.ts)                                                                                                                                                                                                                                  |
| The anatomy of a component as its page lists it, held against the parts of its recipe                                                        | `anatomyIn` and `anatomyProblems` of [`docs/components.ts`](../scripts/docs/components.ts)                                                                                                                                                                                                                                    |
| What every page of the docs must be: each example a case, each page on the site, a component's page in its frame                             | [`docs/pages.ts`](../scripts/docs/pages.ts)                                                                                                                                                                                                                                                                                   |
| The modules of the site that name every component and every icon, as text                                                                    | [`registry/registry.ts`](../scripts/registry/registry.ts)                                                                                                                                                                                                                                                                     |
| What a release publishes for a tag: the tarballs, their order, and the notes from the changelogs                                             | [`release/main.ts`](../scripts/release/main.ts), [`release/notes.ts`](../scripts/release/notes.ts)                                                                                                                                                                                                                            |

## For the agents that use it

Much of the code that calls a component library is written by a coding
agent. So the interface is designed for a reader that reads fast, has
seen many libraries, and guesses when two ways look alike. Each line
names what keeps it today; what would keep it better is
[planned](#planned).

| What holds                                                                                                                                              | Kept by                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| There is one way to do each thing: one component for a job, one prop name for an idea                                                                   | The spec of each component, approved before it is built; [Names](conventions.md#names-and-docs)                                                       |
| A component has one form: props for a control, parts for what holds the app's own content ([Props or parts](architecture.md#props-or-parts))            | The spec of each component, which names its form; `api/<package>.d.ts`, where a part or a hook would be seen                                          |
| The import path is the component's name (`@lynstack/gom-react/segmented-control`)                                                                       | `exports`, one entry per component, which the build reads its entries from                                                                            |
| Every prop has a doc, and its type is a union of literals                                                                                               | `api/<package>.d.ts`, read in the diff                                                                                                                |
| The tokens are shadcn/ui's, which an agent already knows                                                                                                | [Color](foundations/color.md)                                                                                                                         |
| A mistake fails to compile, instead of waiting for a review                                                                                             | The types: an unknown variant, an icon button with no label                                                                                           |
| What can't fail early says what to do instead                                                                                                           | A warning in development only, which says what to do instead (`dev-warning.ts` of the binding): a toast that no `Toaster` shows, a second `Toaster`   |
| The docs of the version that is installed are in the package, and a skill names every component and the rules ([Coding agents](start/coding-agents.md)) | `pnpm docs:check`, which compares the skill with the sources; the build, which writes the docs; `pnpm packed`, which fails for a page that is missing |
| Every change to the public API is seen                                                                                                                  | `api/<package>.d.ts`, which `pnpm check` compares with the build, read in the diff                                                                    |

## Planned

What is designed and not built yet. Nothing here exists in a published
package: a page that relies on one of these says so and links here.

- **Screenshots** of each case, compared with the last ones, also in
  forced colors, and of each case as the server rendered it beside the
  hydrated one. They wait for the one environment that takes them, since
  a screenshot depends on the machine that takes it.
- **`@lynstack/gom-core/testing`**: the checks that the repository runs
  on itself (a raw color, a recipe conflict, a theme below its
  contrast), as test suites that an app runs on its own recipes and
  theme. Until then a theme is checked in a clone of the repository
  ([Theming](guides/theming.md#check-the-contrast)).
- **The size of each entry**, measured in CI and compared with numbers
  kept in the repository.
- **Lint rules**: one on the imports of the core, which must name no
  framework; one that requires a doc on every exported prop; and the
  entries of a package checked against the names of its folders.
- **A warning in development for a prop** used in a way that shows
  nothing, as there is for a toast with no `Toaster`.
- **`@lynstack/gom-solid`**: the same components for Solid.

## What the first slice settled

The first component, Button, was built through every layer before any
other, so that how the packages are built was settled against a real
component. What it settled:

1. **Entries of the binding.** A package is built with `unbundle`: each
   module is written as its own file, so `"use client"` stays at the top
   of every module that has it, and two entries share a module, not a
   chunk. `pnpm directives` checks each built file against its source.
   An entry made of several modules, as Dialog is, has each of them
   written under it in `api/<package>.d.ts`, so that a type one of them
   holds is in the diff too.
2. **The stylesheet's `@source`.** A package's stylesheet is at its root
   and names the built modules of its own `dist` folder,
   `./dist/**/*.js`, and not the folder: a type declaration and a source
   map hold the sources' comments, and Tailwind writes a utility for any
   word of prose that names one. The React package's imports the core's,
   so a host imports one stylesheet and one theme. Tailwind finds every
   class both ways: through pnpm's link in this workspace, which the
   browser tests prove (without the `@source`, 55 of the 74 fail), and
   from the packed packages, which `pnpm packed` puts into two hosts
   outside the workspace and compiles as an app does: one with a flat
   `node_modules`, and one that installs the tarballs with pnpm, whose
   TypeScript also checks a module that imports three components. It
   fails for a file that Tailwind reads there and that is no built
   module.
3. **The recipes' classes.** The build keeps each class name whole, and
   `recipes.test.ts` checks every recipe ([above](#what-checks-a-components-styles)).
4. **Themes.** `teal`, `jade` and `violet` are in
   `packages/core/themes`, each value held by sRGB and each pair at its
   contrast, kept by `themes.test.ts`.
5. **Cases.** [Above](#what-checks-a-components-styles). A case is a name
   and an element. The site has an address for each theme, as a host
   imports one theme, and a module that `pnpm registry --update` writes
   names the cases file of each component. The browser tests name the
   cases they drive.
6. **Fonts.** A host loads Be Vietnam Pro itself
   ([Installation](start/installation.md#4-load-the-font-and-set-up-the-document)).
   The site declares six `@font-face` rules in `apps/site/src/fonts.css`,
   a Latin and a Vietnamese file of `@fontsource/be-vietnam-pro` for each
   of the three weights, each with its `unicode-range`, so that a page
   fetches only the files whose letters it has.

Every component since has followed the same path.

## CI

`.github/workflows/ci.yml` runs on each push to `main` and to `next`,
and on each pull request, in jobs side by side, so that the run takes as
long as the slowest one:

| Job          | Runs                                                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `repository` | `pnpm check`, the command run before a commit, so the two can't drift                                                                |
| `browser`    | `pnpm test:browser` in each engine, Chromium, Firefox and WebKit, a quarter of the tests on each of four runners: twelve jobs in all |

What keeps it short:

- A newer push to the same branch cancels the run before it.
- pnpm's store is cached on the lockfile. Only the first job saves it.
- A browser job downloads the browser of its engine alone, and of
  Chromium the headless shell, which is all a headless run needs. It is
  not cached: Playwright's own guide finds that restoring it takes as
  long as downloading it, and what it needs of the system cannot be
  cached.
- Four runners for each engine keep the slowest, WebKit, under the time
  limit. The number is a guess from a Mac, where no runner was timed:
  read the first runs, and give an engine fewer where it has time to
  spare.
- Each job has a time limit, so a run that hangs ends.

CodeQL reads the code and the workflows for security faults on each push
to `main` and on each pull request. It has no file here: GitHub's default
setup runs it (Settings, Advanced Security).

## Looking at a component

`pnpm site` builds the packages and the site, and serves it at
`http://localhost:4318`: `/teal`, `/jade` and `/violet`, each with the
docs, the cases of each component on one page (`/teal/cases` leads to
them), a link to each case alone, and a panel that changes the theme and
the scheme. A change is looked at there in each theme and scheme, at
phone and desktop width, by keyboard, with Vietnamese text.
The site draws the built packages, so build again after a change, or run
`pnpm --filter @gom/site dev` beside
`pnpm --filter "./packages/*" build --watch`.
