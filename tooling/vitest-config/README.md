# @gom/vitest-config

How every package of the repository runs its tests, and what those tests
share.

> Internal to this repository: `private`, not published.

## Presets

The root `vitest.config.ts` lists one project for each group of tests:

```ts
import { ROOT_OPTIONS, dom, unit } from "@gom/vitest-config";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    ...ROOT_OPTIONS,
    projects: [
      unit("core", ["packages/core/src/**/*.test.ts"]),
      dom("react", ["packages/react/src/**/*.test.tsx"]),
    ],
  },
});
```

| Export         | For                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------- |
| `unit`         | Code that needs no page. Node.js, and the files of the project share one module graph.            |
| `dom`          | Components and utilities on the DOM. jsdom, a page for each file, Testing Library's matchers.     |
| `ROOT_OPTIONS` | What only the root takes: a shuffled order, a run with no test fails, when a test counts as slow. |

Both presets never retry a test, restore what a test stubbed or faked,
fail a test with no assertion, and load `setup/guards`.

## What a test imports

| Entry                         | Holds                                                                                                                                                        |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `@gom/vitest-config/log`      | `expectLogged(level, message)`: the one way for a test to log an error or a warning and pass                                                                 |
| `@gom/vitest-config/user`     | `setupUser()`: the person who uses the page in one test, whose waits advance the timers when they are faked                                                  |
| `@gom/vitest-config/files`    | `readText(file)` and `filesUnder(folder)`: a stylesheet, a theme or the sources of a package as text, each named by its path from the root of the repository |
| `@gom/vitest-config/modules`  | `modulesAt(files)`: what each module exports, loaded by its file as the run loads it, so that a test checks every recipe on disk and no list names them      |
| `@gom/vitest-config/tailwind` | `compileTailwind(css)`: Tailwind compiled as a host's does it, with `css` after it, which then writes the CSS of some classes                                |

## Setup files

| File           | Does                                                                                                                                                                    |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `setup/guards` | Before each test, watches the console and refuses the network; after it, puts the real timers back and fails the test for what it found                                 |
| `setup/dom`    | Adds the matchers, empties the page, its storage and the announcer's regions after each test, turns on React's `act` warning, and gives jsdom what it has no layout for |

## Lint rules

`oxlint.json` holds the rules for the tests that run on vitest. A package
extends it beside the root configuration, and names the vitest plugin
among its plugins.

## Proofs

`fixtures/` holds tests written to pass or to fail, each named for which
it must do. `guards.test.ts` runs them, on `node:test`, and checks that
each ends as its name says, and that each one that fails does so for the
reason its guard gives. A guard that is removed makes its fixture pass,
which fails the proof. No other run includes the fixtures, and the linter
skips them, since each breaks a rule on purpose.

[Tests](../../docs/development.md#tests) has each rule, with what keeps
it.
