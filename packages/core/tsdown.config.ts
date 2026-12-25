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
  // loads only what it imports.
  entry: ENTRIES,
  failOnWarn: true,
  platform: "neutral",
  publint: { strict: true },
  sourcemap: true,
  target: "es2022",
  tsconfig: "tsconfig.build.json",
});
