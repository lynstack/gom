/**
 * Runs the fixtures: tests written to pass or to fail, by which
 * `guards.test.ts` proves what the presets enforce. No other run includes
 * them.
 */
import { defineConfig } from "vitest/config";

import { ROOT_OPTIONS, dom, unit } from "../index.ts";

const FIXTURES = "tooling/vitest-config/fixtures";

export default defineConfig({
  test: {
    ...ROOT_OPTIONS,
    projects: [
      unit("unit", [`${FIXTURES}/unit/*.fixture.ts`]),
      dom("dom", [`${FIXTURES}/dom/*.fixture.tsx`]),
    ],
  },
});
