/** A theme of the library: one product's colors. */
type Theme = "jade" | "teal" | "violet";

/** A scheme: light or dark. */
type Scheme = "dark" | "light";

/** The themes, in the order the site offers them. */
const THEME_NAMES: readonly Theme[] = ["teal", "jade", "violet"];

/** The first theme: the one of an address that names none, as the first page of the site. */
const [FIRST_THEME = "teal"] = THEME_NAMES;

export { FIRST_THEME, THEME_NAMES };
export type { Scheme, Theme };
