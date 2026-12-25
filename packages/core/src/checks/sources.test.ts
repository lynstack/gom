import { darkVariantLines, rawColorLines } from "./raw-colors.ts";
import { describe, expect, it } from "vitest";
import { filesUnder, readText } from "@gom/vitest-config/files";

import type { Line } from "./raw-colors.ts";

/** The modules whose subject is colors as they are written: each reads or names them on purpose. */
const ABOUT_COLORS = new Set([
  "packages/core/src/color/color.ts",
  "packages/core/src/color/oklch.ts",
  "packages/core/src/checks/raw-colors.ts",
]);

/** What the packages ship or draw with: every source but the tests. */
const sources = ["packages/core/src", "packages/react/src"]
  .flatMap((folder: string) => filesUnder(folder))
  .filter(
    (file: string) => !/\.test\.tsx?$/u.test(file) && !ABOUT_COLORS.has(file),
  );

/** The cases and the examples of Toast, which the site draws under the one `Toaster` of its layout. */
const ofToast = sources.filter((file: string) =>
  /\/toast\/(?:toast[a-z-]*\.cases|examples\/[a-z-]+)\.tsx$/u.test(file),
);

/** Where `find` finds something in the sources, each as `file:line: text`. */
function found(find: (source: string) => readonly Line[]): readonly string[] {
  return sources.flatMap((file: string) =>
    find(readText(file)).map(
      (line: Line) => `${file}:${line.number}: ${line.text.trim()}`,
    ),
  );
}

describe("the sources of the packages", () => {
  it("are the recipes, the components and their cases", () => {
    expect(sources).toContain("packages/core/src/button/button.ts");
    expect(sources).toContain("packages/react/src/button/button.tsx");
    expect(sources).toContain("packages/react/src/button/button.cases.tsx");
  });

  it("write no color but a token", () => {
    expect(found(rawColorLines)).toStrictEqual([]);
  });

  it("never write the dark variant: the tokens carry both schemes", () => {
    expect(found(darkVariantLines)).toStrictEqual([]);
  });

  it("draw no Toaster in a case or an example of Toast: the layout of the page draws the one, and a second warns in development", () => {
    expect(ofToast).toHaveLength(10);
    expect(
      ofToast.filter((file: string) => readText(file).includes("<Toaster")),
    ).toStrictEqual([]);
  });
});
