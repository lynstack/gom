import { THEMES, themeStylesheet } from "@/theme/themes.ts";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";
import { bodyOf } from "@/theme/theme-scope.tsx";
import { lookOf } from "@/theme/theme-names.ts";

/** The tokens that a theme is told by where it is offered: its page, its text and its main color. */
const TOLD_BY = /^\s*--(?:background|foreground|primary):/u;

/** What the rule `selector` of `sheet` gives those tokens. */
function toldIn(sheet: string, selector: string): string {
  return bodyOf(sheet, selector)
    .split("\n")
    .filter((line: string) => TOLD_BY.test(line))
    .map((line: string) => line.trim())
    .join("");
}

/** The colors of `theme` under its class, in the scheme of the page. */
function rulesOf(theme: Theme): string {
  const sheet = `\n${themeStylesheet(theme)}`;
  const look = `.${lookOf(theme)}`;
  return `${look}{${toldIn(sheet, ":root")}}.dark ${look}{${toldIn(sheet, ".dark")}}`;
}

/**
 * The rules that let any page offer each theme in its own colors, under
 * the class that `lookOf` names: three colors a theme, and not its whole
 * file, since every page carries them.
 */
function ThemeLooks(): ReactNode {
  return <style>{THEMES.map((theme: Theme) => rulesOf(theme)).join("")}</style>;
}

export { ThemeLooks };
