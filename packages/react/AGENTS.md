# The React binding — Agent Instructions

Scoped to `packages/react`, `@lynstack/gom-react`. The root `AGENTS.md`
applies too.

- A component is designed before it is built: its page under
  `docs/components` and a drawing of it are approved first
  ([Adding a component](../../docs/development.md#adding-a-component)).
- A component has a folder of its own, `src/<name>`
  ([The files of a component](../../docs/development.md#the-files-of-a-component)).
  What several components use is in `src/shared`:
  [Shared modules](../../docs/development.md#shared-modules) names each.
  A module of another folder is imported as `#src/shared/field-ids.ts`,
  never with `../`, which the linter refuses.
- A class that a component would write itself belongs in the core's
  recipe, where the conflict test reads it.
- A file that holds state, an event handler or a part of Ark UI starts
  with `"use client"`. What an app imports is `<name>.entry.ts`, with no
  directive, unless the component is one module that has none either
  ([Files and packages](../../docs/conventions.md#files-and-packages)).
  After a build, `pnpm directives` fails for a directive that the build
  lost, and for a recipe that an entry with the directive hands on.
- One entry for each component, and no root entry: a line in `exports`
  of `package.json`, which the build reads its entries from, and a diff
  of `api/gom-react.d.ts` to read. It is asked first, as every export
  and every prop is.
- A recipe that gives classes to several parts names them as Ark UI
  does. A new one adds a line to `src/shared/ark-names.ts`, or for a
  control that comes with its words to `src/shared/control-ark-names.ts`:
  `src/shared/parts.test.tsx` fails for a recipe with no line. Each part
  carries its name on the page, in `data-part`, which the component's
  test asks with `unnamedParts`.
- An app's `data-*` attributes go on the root element, under the
  component's own: `dataAttributesOf`, or `PartRoot` where the root is a
  part of Ark UI, which lays its own attributes under the app's.
- A component whose props are those of its element
  (`extends ComponentProps<"span">`) cannot take them as read-only: React
  declares none of them so. Name the type of its props beside
  `ButtonProps` in the list of `typescript/prefer-readonly-parameter-types`
  of the root `.oxlintrc.json`, which the maintainer approved for every
  such component. Each prop of its own is still declared `readonly`.
- `<name>.cases.tsx` imports its component by the package's own path, as
  an app does. An example is a file of `<name>/examples`, whose code its
  page of the docs holds: `pnpm docs:check --update` writes it there. The
  cases of a new component reach the site by `pnpm registry --update`.
- What only a browser computes is tested on the site, in
  `apps/site/browser/<name>.test.ts`.
