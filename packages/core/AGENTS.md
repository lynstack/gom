# The core — Agent Instructions

Scoped to `packages/core`, `@lynstack/gom-core`. The root `AGENTS.md`
applies too.

- No framework here: nothing imports React, Solid or Ark UI. What needs a
  page takes the element as an argument.
- A recipe has a folder of its own, `src/<name>`, as each utility that an
  app imports has. What several recipes share is in `src/parts`, and
  what the repository runs on itself in `src/checks`:
  [Shared modules](../../docs/development.md#shared-modules) names each.
  A module of another folder is imported as `#src/parts/button-parts.ts`,
  never with `../`, which the linter refuses.
- One entry for each subpath an app imports, and no root entry: a line
  in `exports` of `package.json`, which the build reads its entries
  from, and a diff of `api/gom-core.d.ts` to read. It is asked first, as
  every export is.
- No list names the recipes: the tests read every module that the disk
  holds, and check each recipe that one exports. Two things are written
  by hand, and a test fails for either left out: the parts that hold one
  that draws a focus ring (`src/checks/ring-holders.ts`), and the pair
  that measures a token laid as a ground at an opacity
  (`src/checks/pairings.ts`).
- The tests run in Node.js, their files in one module graph: a module
  keeps no state that a test changes.
