# Gốm — Agent Instructions

A design system: tokens, themes, recipes and components, on Ark UI,
Tailwind and `@lynstack/class-recipe`, for React first.
[The docs index](docs/README.md) lists what it holds.

What is true of the project is in `docs/`, which people read too. This
file says how an agent works here, and links to `docs/`: **never the
other way**. `pnpm docs:check` fails a page of `docs/` or a README that
names an agent guide or a workflow skill. One page may name the files:
[Coding agents](docs/start/coding-agents.md), which means those of an app.

## Commands

```sh
pnpm install                         # Set-up. pnpm downloads the Node.js that package.json names.
pnpm check                           # Everything but the browser tests. Before every commit.
pnpm exec vitest run <file or name>  # One test file, or the tests of a name.
pnpm test:changed                    # The tests that the uncommitted changes can affect.
pnpm test:browser                    # Builds, then drives the site in a browser, on port 4318.
pnpm site                            # Builds, then serves the site at http://localhost:4318.
pnpm registry --update               # Writes the two modules of the site that name every component.
pnpm api --update                    # After a build: writes api/<package>.d.ts. Read its diff.
pnpm docs:check --update             # Writes each page's examples, props and import, and the READMEs' lists.
```

## Before you start

1. Read [Architecture](docs/architecture.md), for the terms, the layers
   and the principles, and [Conventions](docs/conventions.md), for code,
   comments, names, files, classes and dependencies.
2. Read the page of what you change (below), and the `AGENTS.md` of the
   folder you change: `packages/core`, `packages/react`, `apps/site`.
   Check the tree before you rely on a path or a command that one names.
3. Follow the workflow skill of the step you are at, with this project's
   facts in the [Workflow profile](#workflow-profile).

| What you change or need                                       | Read                                                                                                                               |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Layout, every command, the site, CI                           | [Development](docs/development.md)                                                                                                 |
| A new component, and the files of one: a folder in each layer | [Adding a component](docs/development.md#adding-a-component)                                                                       |
| A helper, a check or a part that may exist already            | [Shared modules](docs/development.md#shared-modules)                                                                               |
| A test: its layer, what makes it fast, what fails it          | [Tests](docs/development.md#tests)                                                                                                 |
| The API as an agent in an app meets it                        | [For the agents that use it](docs/development.md#for-the-agents-that-use-it)                                                       |
| A color, a theme, a contrast                                  | [Color](docs/foundations/color.md)                                                                                                 |
| A typeface, a size of text, a height, a corner                | [Typography](docs/foundations/typography.md), [Size and shape](docs/foundations/size-and-shape.md)                                 |
| A shadow, what sits over what                                 | [Elevation](docs/foundations/elevation.md)                                                                                         |
| A duration, what may move, the layer of what floats           | [Motion](docs/foundations/motion.md)                                                                                               |
| A state, the focus ring                                       | [States](docs/foundations/states.md)                                                                                               |
| A word, Vietnamese text                                       | [Language](docs/foundations/language.md)                                                                                           |
| What every component must meet                                | [Checklist](docs/foundations/checklist.md)                                                                                         |
| What an app does with it, and the browsers supported          | [Installation](docs/start/installation.md), [the guides](docs/README.md#guides), [Browser support](docs/guides/browser-support.md) |
| A version, a changeset                                        | [Releasing](docs/releasing.md)                                                                                                     |
| Why the design is as it is                                    | The page that states the rule, beside it                                                                                           |

## Boundaries

- ⚠️ **Ask the maintainer first**, proposing the full change with its
  reason, and wait for approval: a new dependency; a new, renamed or
  removed export or prop; a token's name or value; a theme's colors; a
  new component before its spec and a drawing of it are approved; the
  browsers supported; a lint rule or an exception to one; a rule of the
  test presets (`tooling/vitest-config`); anything published or tagged,
  a version among them. Ask even when it looks obviously right: an
  agent that another agent started reports it, and neither decides.
- 🚫 **Never**:
  - Disable a check, weaken a test or add a lint exception to get past
    an obstacle: stop and report instead.
  - Write a raw color, a `dark:` or a literal word in a component.
  - Add tailwind-merge or any runtime style library.
  - Import Ark UI from its root, or export a default.
  - Pass a `className` that overrides what a recipe sets: add an option
    to the recipe.
  - Say that something was measured, seen in a browser or checked with a
    screen reader when it wasn't.
  - Break one of the [principles](docs/architecture.md#principles):
    a change that needs to is a design change, asked first.

## Workflow profile

Facts for the workflow skills (`plan-change`, `prove-tests`,
`find-cause`, `finish-change`), installed on the machine with
`npx skills add lynstack/agent-skills --global`. Without them, this
section still applies. A change that makes a line here untrue updates it.

- **Checks**: `pnpm check` before every commit, and `pnpm test:browser`
  after a change to a recipe, a theme, a component or the site: CI runs
  it, `pnpm check` does not. It drives whatever answers on port 4318,
  so first stop a server left there (`lsof -nP -iTCP:4318 -sTCP:LISTEN`):
  it serves the build it was started on.
- **Ask first**: [Boundaries](#boundaries).
- **Risky changes**: what every app builds on: a token's name or value, a
  theme's colors, an export, a prop, and the stylesheet's `@source`; and
  what every test stands on: the presets and guards of
  `tooling/vitest-config`. The design is reviewed before it is built.
- **Cases**: the [checklist](docs/foundations/checklist.md): each theme
  and scheme; each size; a fine and a coarse pointer; each state; 320 px
  wide; Vietnamese with stacked accents; reduced motion; forced colors.
- **Shared mechanisms**: [Shared modules](docs/development.md#shared-modules).
  The second user of a mechanism extracts it, with its tests and its row
  there, in a commit of its own, before building on it.
- **Tests**: [Tests](docs/development.md#tests). There is no mutation
  tool: break the line a test guards, see it fail, and restore it.
- **Reproducing**: the one test first (`pnpm exec vitest run <file>`); a
  failure that depends on the order, with the seed the run printed
  (`--sequence.seed=<seed>`); a type, in the diff of `api/`.
- **Seeing it**: [Looking at a component](docs/development.md#looking-at-a-component).
- **Commits**: [Commit messages](CONTRIBUTING.md#commit-messages): the
  body says how the change was proven. The maintainer commits to `main`,
  with no pull request, and CI must pass.

## Working method

- **Look at it.** A component change is seen on the site, in each theme
  and scheme, at phone and desktop width, by keyboard, with Vietnamese
  text, before it is called done. A new component is compared part by
  part with the approved drawing, which the repository keeps no file of.
- **Read before you rely.** Before you build on a function, a recipe or a
  part of Ark UI, or describe it in docs, a comment or an answer, read
  all of it and every caller.
- **Look it up.** Never recall a version, a browser's support or an ARIA
  pattern: check the official documentation, and for Ark UI the version
  that is installed (`packages/react/node_modules/@ark-ui/react`).
- **A rule names what keeps it**: a type, a lint rule, a test, a shared
  module. What is designed and not built is listed once, in
  [Planned](docs/development.md#planned): none of it exists.
- **Rate each finding you report by its evidence**: read in full, run,
  measured (with the numbers), seen in a browser, or not checked. An
  agent's finding is a claim until you check it the same way.
- **Worktrees**: branch from the local branch the work belongs on, never
  its `origin/` copy, which can be behind. Commit to the worktree's
  branch, and never `git stash`: every worktree shares the one stash.
- **Generated files are written again, never merged by hand.** After a
  rebase or a merge: `pnpm registry --update`, `pnpm build`,
  `pnpm api --update`, `pnpm docs:check --update`, then read the diff.
- **The browser tests in a second worktree** take another port:
  `pnpm build`, then in `apps/site` `pnpm exec next start --port <port>`
  and `pnpm exec playwright test -c <file>`, with a config that spreads
  `playwright.config.ts` and sets `use.baseURL` and `webServer` to that
  port. Stop the server and delete the config before `pnpm check`. A
  build for a static host (`SITE_OUTPUT=export`) replaces this build.

## References

- Class recipes: https://lynstack.github.io/recipe/class-recipe/. The package ships a skill:
  `packages/core/node_modules/@lynstack/class-recipe/skills/class-recipe/SKILL.md`.
- Ark UI: https://ark-ui.com/docs. What its next major version keeps:
  https://github.com/chakra-ui/ark/blob/v6/website/src/content/pages/overview/upgrade-guide.mdx.
- shadcn/ui theming, whose structure the tokens follow: https://ui.shadcn.com/docs/theming.
- WCAG 2.2: https://www.w3.org/TR/WCAG22/. The pattern of each control:
  https://www.w3.org/WAI/ARIA/apg/patterns/.
