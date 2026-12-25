import { describe, expect, it } from "vitest";
import { filesUnder, readText } from "@gom/vitest-config/files";

import { colorTokensOf, themeOf, themeProblems } from "./theme-checks.ts";

const tokens = colorTokensOf(readText("packages/core/styles.css"));
const themes = filesUnder("packages/core/themes");

describe("the themes", () => {
  it("are jade and violet", () => {
    expect(themes).toStrictEqual([
      "packages/core/themes/jade.css",
      "packages/core/themes/violet.css",
    ]);
  });

  it("are checked for every color token that Interface lists", () => {
    expect(tokens).toHaveLength(31);
  });

  it.each(themes)(
    "%s gives every token a color that sRGB holds, each pair at its contrast",
    (file: string) => {
      const theme = themeOf(readText(file));

      expect(themeProblems(theme, tokens)).toStrictEqual([]);
    },
  );
});
