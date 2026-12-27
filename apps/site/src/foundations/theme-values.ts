import type { Ground, Pairing } from "@core/checks/pairings.ts";
import type { Scheme, Theme } from "@/theme/themes.ts";
import { colorTokensOf, themeOf } from "@core/checks/theme-checks.ts";
import { contrast, over } from "@core/color/color.ts";
import { libraryStylesheet, themeStylesheet } from "@/theme/themes.ts";
import { PAIRINGS } from "@core/checks/pairings.ts";

/** The value that a theme gives a token in each color scheme, as its file writes it. */
type Written = Readonly<Record<Scheme, string>>;

/** A token that is drawn on a ground, with the contrast between them in each color scheme and the least it must have. */
interface Measured {
  readonly drawn: string;
  readonly least: number;
  readonly on: string;
  readonly ratio: Readonly<Record<Scheme, number>>;
}

/** The name of each color token of the library, in the order of its stylesheet. */
function colorTokens(): readonly string[] {
  return colorTokensOf(libraryStylesheet());
}

/** What `theme` gives `token` in each color scheme, as its file writes it. */
function writtenOf(theme: Theme, token: string): Written {
  const values = themeOf(themeStylesheet(theme));
  return {
    dark: values.dark.get(token) ?? "",
    light: values.light.get(token) ?? "",
  };
}

/**
 * The contrast of `drawn` on `on` in `theme`, in each color scheme: a
 * color that is written with an alpha is measured as the page blends it
 * over what it is drawn on.
 */
function ratioOf(theme: Theme, drawn: string, on: string): Measured["ratio"] {
  const ink = writtenOf(theme, drawn);
  const ground = writtenOf(theme, on);
  return {
    dark: contrast(over(ink.dark, ground.dark), ground.dark),
    light: contrast(over(ink.light, ground.light), ground.light),
  };
}

/**
 * Each pair of tokens that the components draw together on a plain
 * ground, as the checks of a theme list them, measured in `theme`. The
 * pairs on a tint are measured by the same checks, and left out here.
 */
function measuredIn(theme: Theme): readonly Measured[] {
  return PAIRINGS.flatMap((pairing: Pairing) =>
    pairing.on
      .filter((ground: Ground) => ground.tint === undefined)
      .map((ground: Ground) => ({
        drawn: pairing.drawn,
        least: pairing.least,
        on: ground.surface,
        ratio: ratioOf(theme, pairing.drawn, ground.surface),
      })),
  );
}

export { colorTokens, measuredIn, writtenOf };
export type { Measured, Written };
