/**
 * How every package of the repository runs its tests. The root
 * `vitest.config.ts` spreads `ROOT_OPTIONS` and lists one project for each
 * group of tests, made by `unit` or by `dom`, so that one process runs them
 * all and they share one Vite server.
 *
 * This module is read when the configuration loads, outside any test: what
 * a test imports is in the other entries of the package.
 */
import type { TestProjectInlineConfiguration } from "vitest/config";

/**
 * A test that takes longer is reported as slow. It still passes: a time
 * limit would fail on a busy machine for no fault of the test.
 */
const SLOW_TEST_MS = 300;

/**
 * The options that only the root configuration takes.
 *
 * - A run that finds no test fails, so a wrong path or filter is seen.
 * - Files and tests run in another order on each run, so a test passes only
 *   on its own setup. The run prints its seed, and `--sequence.seed=<seed>`
 *   repeats its order.
 * - No coverage and no watching unless asked for.
 */
const ROOT_OPTIONS = {
  passWithNoTests: false,
  sequence: { shuffle: true },
  slowTestThreshold: SLOW_TEST_MS,
} as const;

/**
 * What both kinds of project share.
 *
 * - A test that fails is never run again: a test that passes on a second
 *   try has a cause to find.
 * - Each test starts from the real globals, environment variables, modules'
 *   own functions and timers, whatever an earlier one stubbed or faked.
 * - A test with no assertion fails.
 * - `setup/guards` fails a test that logs an error or a warning it did not
 *   expect, or that reaches for the network.
 */
const SHARED = {
  expect: { requireAssertions: true },
  restoreMocks: true,
  retry: 0,
  sequence: { shuffle: true },
  unstubEnvs: true,
  unstubGlobals: true,
} as const;

const GUARDS = "@gom/vitest-config/setup/guards";

/**
 * A project for code that needs no page: recipes, color math, utilities
 * that take their inputs as arguments. It runs in Node.js, and its files
 * share one module graph, which is what makes it fast. So a module must
 * not keep state that a test changes: the next file would see it.
 *
 * @param name The project's name, which `--project` takes.
 * @param include The test files, as globs from the root of the repository.
 */
function unit(
  name: string,
  include: readonly string[],
): TestProjectInlineConfiguration {
  return {
    extends: true,
    test: {
      ...SHARED,
      environment: "node",
      include: [...include],
      isolate: false,
      name,
      setupFiles: [GUARDS],
    },
  };
}

/**
 * A project for code that needs a page: components, and utilities on the
 * DOM. It runs in jsdom, each file in a page of its own, with Testing
 * Library's matchers, and unmounts what a test rendered.
 *
 * @param name The project's name, which `--project` takes.
 * @param include The test files, as globs from the root of the repository.
 */
function dom(
  name: string,
  include: readonly string[],
): TestProjectInlineConfiguration {
  return {
    extends: true,
    test: {
      ...SHARED,
      environment: "jsdom",
      include: [...include],
      isolate: true,
      name,
      setupFiles: [GUARDS, "@gom/vitest-config/setup/dom"],
    },
  };
}

export { ROOT_OPTIONS, dom, unit };
