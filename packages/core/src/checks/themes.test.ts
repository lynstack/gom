import { describe, expect, it } from "vitest";
import { filesUnder, readText } from "@gom/vitest-config/files";

import { colorTokensOf, themeOf, themeProblems } from "./theme-checks.ts";
import { contrast } from "#src/color/color.ts";

const tokens = colorTokensOf(readText("packages/core/styles.css"));
const themes = filesUnder("packages/core/themes");

/** How light each of `names` is in the dark of the theme that `css` writes: its contrast with black. */
function lightInDark(css: string, names: readonly string[]): readonly number[] {
  const { dark } = themeOf(css);
  return names.map((name: string) => {
    const color = dark.get(name);
    return color === undefined ? 0 : contrast(color, "#000000");
  });
}

describe("the themes", () => {
  it("are jade, teal and violet", () => {
    expect(themes).toStrictEqual([
      "packages/core/themes/jade.css",
      "packages/core/themes/teal.css",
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

  it.each(themes)(
    "%s makes what floats lighter than a card in dark, and a card lighter than the page",
    (file: string) => {
      const [page = 0, card = 0, popover = 0] = lightInDark(readText(file), [
        "background",
        "card",
        "popover",
      ]);

      expect(card).toBeGreaterThan(page);
      expect(popover).toBeGreaterThan(card);
    },
  );
});
