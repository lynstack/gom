import { defineConfig } from "tsdown";

import manifest from "./package.json" with { type: "json" };

/**
 * The source of each module that `exports` names, so that the two cannot
 * differ: `./dist/button/button.js` is built from `src/button/button.ts`,
 * or from its `.tsx`. A stylesheet is no module, and has no source here.
 */
const ENTRIES = Object.values(manifest.exports).flatMap(
  (target: string | { readonly default: string }) =>
    typeof target === "string"
      ? []
      : [
          target.default.replace(
            /^\.\/dist\/(?<module>.+)\.js$/u,
            "src/$<module>.{ts,tsx}",
          ),
        ],
);

export default defineConfig({
  // A stylesheet has no types to resolve: the host's Tailwind reads it.
  attw: { excludeEntrypoints: [/\.css$/u], profile: "esm-only" },
  dts: { generator: "oxc" },
  // One entry for each subpath of `exports`, and no root entry: an app
  // loads only what it imports. A component that runs in the browser is
  // handed on by its `.entry` module, which has no "use client", so that
  // a server can call the recipe it hands on with it.
  entry: ENTRIES,
  failOnWarn: true,
  platform: "neutral",
  publint: { strict: true },
  sourcemap: true,
  // Rolldown warns that a bundle may lose "use client". Here none does:
  // `unbundle` writes each module as its own file, and `pnpm directives`
  // checks that each built file kept the directive of its source.
  suppressWarnings: /module level directive "use client"/u,
  target: "es2022",
  tsconfig: "tsconfig.build.json",
  unbundle: true,
});
