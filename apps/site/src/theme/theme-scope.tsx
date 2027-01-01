import type { Scheme, Theme } from "@/theme/themes.ts";
import { THEMES, themeStylesheet } from "@/theme/themes.ts";
import type { ReactNode } from "react";

/**
 * The classes that put what they hold in `theme`, whatever the theme of
 * the page, and in `scheme` when one is given, whatever the color
 * scheme of the page: without one it follows the page's.
 */
function scopeOf(theme: Theme, scheme?: Scheme): string {
  return scheme === undefined
    ? `in-theme-${theme}`
    : `in-theme-${theme} in-${scheme}`;
}

/** What is between the braces of the rule of `sheet` whose selector is `selector`. */
function bodyOf(sheet: string, selector: string): string {
  const [, after = ""] = sheet.split(`\n${selector} {`);
  return after.slice(0, after.indexOf("}"));
}

/**
 * The file of `theme` as rules for what `scopeOf` holds: its values for
 * light under the class, its values for dark under the class in a dark
 * page or where dark is asked for, and its values for light again where
 * light is asked for in a dark page.
 */
function scopedSheet(theme: Theme): string {
  const sheet = `\n${themeStylesheet(theme)}`;
  const scope = `.in-theme-${theme}`;
  const light = `${bodyOf(sheet, ":root")}color-scheme: light;`;
  const dark = `${bodyOf(sheet, ".dark")}color-scheme: dark;`;
  return [
    `${scope} {${light}}`,
    `.dark ${scope}, ${scope}.in-dark {${dark}}`,
    `.dark ${scope}.in-light {${light}}`,
  ].join("\n");
}

/**
 * The rules that let a page show each theme of the library side by
 * side, each under its own class (`scopeOf`), in the color scheme of
 * the page. A page that compares the themes renders it once.
 */
function ThemeScopes(): ReactNode {
  return (
    <style>{THEMES.map((theme: Theme) => scopedSheet(theme)).join("\n")}</style>
  );
}

export { ThemeScopes, bodyOf, scopeOf };
