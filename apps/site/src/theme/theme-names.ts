/** A theme of the library: one product's colors. */
type Theme = "jade" | "teal" | "violet";

/** A scheme: light or dark. */
type Scheme = "dark" | "light";

/** The themes, in the order the site offers them. */
const THEME_NAMES: readonly Theme[] = ["teal", "jade", "violet"];

/** The first theme: the one of an address that names none, as the first page of the site. */
const [FIRST_THEME = "teal"] = THEME_NAMES;

/** The name of `theme` as a person reads it: `Teal`. */
function labelOf(theme: Theme): string {
  return `${theme.charAt(0).toUpperCase()}${theme.slice(1)}`;
}

/** The class that puts a small picture in the colors of `theme`, which every page of the site has (`ThemeLooks`). */
function lookOf(theme: Theme): string {
  return `look-of-${theme}`;
}

export { FIRST_THEME, THEME_NAMES, labelOf, lookOf };
export type { Scheme, Theme };
