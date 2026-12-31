# Conventions

This page is for anyone who changes the code. It says how code, comments,
names, files and docs are written here. The foundations, from
[Design principles](foundations/design-principles.md) on, have the same
for what a person sees, and
[Architecture](architecture.md#principles) the principles the design
rests on.

Tools enforce what they can: where a rule names one, fix the code, never
the rule. A rule about components holds from the first component; the
tool that keeps it is built with what it guards.

## Names and docs

- Everything in the repository is in American English.
- A name says everything the code does. A function that writes doesn't
  take a read-only name, and a predicate changes nothing.
- One rule, one name. Two things with near names and different rules get
  names that say how they differ, or become one.
- A recipe is named for its component, with `Recipe`: `buttonRecipe`,
  `switchRecipe`. So a recipe is told from its component at a glance,
  and none needs a name of its own where the component's is a word
  JavaScript keeps. The recipes' test keeps it.
- A part of a component has the name [Ark UI](https://ark-ui.com/docs)
  gives that part: `root`, `trigger`, `content`, `indicator`,
  `helperText`, `errorText`. It is the name of the part in its recipe,
  so a person who knows Ark UI knows where each class goes, and the name
  the part carries on the page, as `data-part="helper-text"`, so a test
  or a style of an app finds a part by its name. A part that Ark UI has
  no name for keeps a plain one, such as `body`. The parts' test of the
  binding keeps the names, on those that the installed Ark UI gives
  (`parts.test.tsx`), and each component's test keeps them on the page
  (`unnamedParts`). A component of one element has no part, and carries
  none: as the trigger of a menu or of a tooltip it carries Ark UI's.
- The same idea has the same name in every component: `variant`, `size`,
  `busy`, `disabled`, `label`, `description`, `error`. A new prop takes
  the name an existing one has for the same idea.
- A public item's doc says what a caller must know: units, what
  `undefined` means, what it does to focus. Every prop has one.
- A fact lives in one place. When the docs, a comment and the code state
  the same one, they change together.

## Comments

Only when needed, and short: first try a better name or a smaller
function. A needed comment says _why_ (a constraint, a browser's quirk,
an accessibility reason) in a line or two. It never restates the code or
its history ("no longer", "used to", "now"): that belongs in the commit
message.

## Docs and READMEs

Each is written for the person who reads it, not for the one who made
the change.

- **A page of docs is for a developer at work.** It is short, plain and
  to the point: what the thing is, what to do, what to watch for. It
  starts with what the reader came for, shows an example before it
  explains one, and leaves out how the page came to be.
- **A README is the front door, and it is there to win the reader.** It
  says in one sentence what the package gives them, shows the shortest
  example that works, then what sets it apart, before any detail. It
  claims only what is true today, and sends the reader to the docs for
  the rest.
- **A doc comment is for the caller**, and a comment for the next reader
  of the code: [Names and docs](#names-and-docs) and
  [Comments](#comments).

## Files and packages

- File and folder names are kebab-case. A file that is one concept is
  named for it (`segmented-control.tsx`).
- A component has a folder of its own, named for it, in the core and in
  each binding: all that belongs to it alone is there, and nowhere else.
  What several components share is in a folder that says so: `parts` in
  the core, for the classes that several recipes share, and `shared` in
  a binding. What the repository runs on itself is in `checks` of the
  core.
- A module imports one of its own folder, or of a folder under it, by a
  relative path, and one of any other folder of its package from the
  sources, as `#src/shared/field-ids.ts`, which `imports` of the
  package's `package.json` resolves. No path climbs with `../`: the
  linter refuses it.
- A suffix names a file's role beside its module: `.test`, `.cases` (a
  component's [cases](architecture.md#terms)), `.entry` (what
  an app imports by the component's path), `.config`, and `.generated` (a
  module that a script writes and `pnpm check` compares, never edited by
  hand).
- An example is a file of `<component>/examples`, named for what it
  shows: one component, written as an app writes it, with its words in
  English. A case that the tests alone drive has them in Vietnamese
  ([Vietnamese](foundations/language.md#vietnamese)).
- A list of the components is never written by hand: it is read from
  `exports` and from what is on disk, by the build, by a test, or by a
  script that writes it and compares it
  ([Layout](development.md#layout)). The one list that is a choice, the
  order of the components on the site, is `components-order.ts`.
- A package exports one subpath per component, and has no root export. It
  exports names, never a default.
- A component file that holds state, an event handler or a part of Ark UI
  starts with `"use client"`. A recipe never does: a server can render
  with it. `pnpm directives` keeps both.
- What an app imports by a path of the binding is `<name>.entry.ts`,
  which hands on the component with its parts and its recipe, or a
  utility of the core, such as `announce`. It has no directive: a
  framework puts every export of a module that has one out of a server's
  reach. A component that is one module with no directive, such as
  `badge`, has no entry: that module exports the recipe itself. Nor has
  an icon.
- The scripts in `scripts` are Node.js programs written in TypeScript
  that Node.js runs directly. Each has a folder with a `main.ts`; what
  several share is in `scripts/shared`; a test sits beside its module as
  `*.test.ts` and uses `node:test`.

## TypeScript and React

- `strict` TypeScript, with the checks `tsconfig.base.json` adds. No
  `any`, no `@ts-ignore`, no non-null `!`, no deprecated API.
- A variant's type is a union of literals, never `string` or a boolean
  for each look.
- A callback receives the value (`onCheckedChange(checked)`), never Ark
  UI's details object.
- Every component, a part included, takes `ref`, `id` and `data-*`:
  `ref` and `id` on the element a user operates (the input, the button)
  or else on its root, and `data-*` on its root, written before the
  component's own attributes so that none replaces `data-part`. Nothing
  else of the element opens up: no free `aria-*`, no free handler. A
  text field takes `aria-describedby`, which it joins to its own
  description and error, for words that stand elsewhere. Where
  Ark UI owns an element's id, a component takes none there, and its page
  says so.
- A component takes every word as a prop ([Words](foundations/language.md#words)).
- A control that the browser has is the browser's own element: a
  `<button>`, a checkbox that says it is a switch. Ark UI is for what
  the platform lacks: a menu, a dialog, a select. A component's page
  says which it is.
- Ark UI is imported by component (`@ark-ui/react/dialog`). Use only what
  its next major version keeps or migrates by codemod. Set our own
  `z-index` on positioners and backdrops.
- An effect synchronizes with something outside React. Derived state is
  computed during render.

## Classes

- Classes that depend on props or state come from a recipe (`cva`, `sva`,
  `cx` of `@lynstack/class-recipe`), never from a lookup object or a
  ternary.
- Classes are joined without tailwind-merge, so every recipe is free of
  conflicts: each CSS property of an element is set in one place. A
  caller's `className` only adds what the recipe leaves alone: layout,
  margin, width. To change something a recipe sets, add an option to it.
- A color is a token ([Color](foundations/color.md)).
  No raw color, and no `dark:`. A tint is an opacity of a token
  (`bg-primary/12`), never a new token.
- Use logical properties (`ps-`, `pe-`, `ms-`, `start-`), never left and
  right. It is a step toward right-to-left support, which the library
  does not have yet ([Browser support](guides/browser-support.md#limitations)).

## Dependencies

- Add one only when its value clearly outweighs its size, upkeep and
  attack surface. Prefer the platform and what is installed.
- Take its latest stable version, written exactly (`saveExact`). What a
  published package itself depends on at run time is the exception: it
  is a caret range from the version the package is tested with
  (`^5.40.3`), so that an app which installs the same library gets one
  copy of it, and a fix of that library reaches the app without a
  release of ours. The lockfile still fixes what the tests run.
- A release is installed once it is a day old:
  `pnpm-workspace.yaml` sets `minimumReleaseAge`, which makes pnpm refuse
  a newer one. Only the project's own packages, `@lynstack/*`, are exempt.
  Never add another exception: pick an older version instead.
