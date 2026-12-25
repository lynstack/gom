/**
 * The tests of every package, in one process. Each group of tests is a
 * project made by a preset of `@gom/vitest-config`, which says what each
 * enforces. `pnpm exec vitest run <filter>` runs the files that match, and
 * `--project <name>` one project.
 */
import { ROOT_OPTIONS, dom, unit } from "@gom/vitest-config";
import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    alias: [
      {
        // A test of one package runs the sources of the core, not its last
        // build, which may be older than the source it tests.
        find: /^@lynstack\/gom-core\/(?<entry>[a-z-]+)$/u,
        replacement: fileURLToPath(
          new URL("packages/core/src/$<entry>/$<entry>.ts", import.meta.url),
        ),
      },
    ],
  },
  test: {
    ...ROOT_OPTIONS,
    projects: [
      unit("core", ["packages/core/src/**/*.test.ts"]),
      dom("react", ["packages/react/src/**/*.test.tsx"]),
    ],
  },
});
