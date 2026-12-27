import { THEME_NAMES } from "@/theme/theme-names.ts";
import type { Theme } from "@/theme/theme-names.ts";
import { createRequire } from "node:module";
import path from "node:path";
import { readFileSync } from "node:fs";

/** The themes of the library, in the order the site offers them. */
const THEMES = THEME_NAMES;

/** The CSS of the file that `specifier` names from `from`, with each file it imports in its place. */
function cssOf(specifier: string, from: string): string {
  const file = createRequire(from).resolve(specifier);
  return readFileSync(file, "utf8").replaceAll(
    /@import\s+"(?<imported>[^"]+)";/gu,
    (_rule: string, imported: string) => cssOf(imported, file),
  );
}

/**
 * The stylesheet of `theme`, as the library ships it: the file that a
 * host imports after the library's stylesheet. A page of the site links
 * the one of its theme, so that one build draws every theme.
 */
function themeStylesheet(theme: Theme): string {
  return cssOf(
    `@lynstack/gom-react/themes/${theme}.css`,
    path.join(process.cwd(), "package.json"),
  );
}

/**
 * The stylesheet of the core, which the stylesheet that an app imports
 * hands on: where each color token is named, and mapped to a color of
 * Tailwind.
 */
function libraryStylesheet(): string {
  const imported = createRequire(
    path.join(process.cwd(), "package.json"),
  ).resolve("@lynstack/gom-react/styles.css");
  return readFileSync(
    createRequire(imported).resolve("@lynstack/gom-core/styles.css"),
    "utf8",
  );
}

/** Whether `name` is a theme of the library. */
function isTheme(name: string): name is Theme {
  return THEMES.some((theme: Theme) => theme === name);
}

export { THEMES, isTheme, libraryStylesheet, themeStylesheet };
export type { Scheme, Theme } from "@/theme/theme-names.ts";
