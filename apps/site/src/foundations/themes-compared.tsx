import type { ReactElement, ReactNode } from "react";
import type { Scheme, Theme } from "@/theme/themes.ts";
import { ThemeScopes, scopeOf } from "@/theme/theme-scope.tsx";
import { Figure } from "@/foundations/figure.tsx";
import { THEMES } from "@/theme/themes.ts";
import { badgeRecipe } from "@lynstack/gom-react/badge";
import { buttonRecipe } from "@lynstack/gom-react/button";

/** The colors that tell people apart, each as the class that fills with it. */
const IDENTITIES = [
  "bg-identity-1",
  "bg-identity-2",
  "bg-identity-3",
  "bg-identity-4",
  "bg-identity-5",
] as const;

/** A few controls in the colors of the look around them: the classes of the recipes on plain elements, which answer nothing. */
function controls(): ReactNode {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span className={buttonRecipe({ size: "sm", variant: "primary" })}>
        Save
      </span>
      <span className={buttonRecipe({ size: "sm", variant: "outline" })}>
        Cancel
      </span>
      <span className={badgeRecipe({ variant: "success" })}>Saved</span>
      <span className={badgeRecipe({ variant: "warning" })}>Draft</span>
    </div>
  );
}

/** The colors that tell people apart, in the look around them. */
function identities(): ReactNode {
  return (
    <div className="mt-4 flex gap-1.5">
      {IDENTITIES.map((fill: string) => (
        <span className={`size-4 rounded-full ${fill}`} key={fill} />
      ))}
    </div>
  );
}

/** One theme in one color scheme, whatever the page's: its words, a few controls, and the colors that tell people apart. */
function lookOf(theme: Theme, scheme: Scheme): ReactElement {
  return (
    <div
      className={`${scopeOf(theme, scheme)} rounded-xl border border-border bg-background p-4 text-foreground`}
      data-look={`${theme} ${scheme}`}
      key={`${theme} ${scheme}`}
    >
      <p className="text-sm font-semibold capitalize">
        {theme} <span className="font-normal">{scheme}</span>
      </p>
      <p className="mt-1 text-sm/6 text-muted-foreground">
        Secondary text, and a <span className="text-primary">link</span>.
      </p>
      {controls()}
      {identities()}
    </div>
  );
}

/** Each theme of the library in light and in dark, side by side, whatever the theme and the color scheme of the page. */
function ThemesCompared(): ReactNode {
  return (
    <Figure
      caption="Each theme in light and in dark, side by side. An app imports one theme; this page scopes every one to compare them."
      className="grid gap-3 sm:grid-cols-2"
      name="themes-compared"
    >
      <ThemeScopes />
      {THEMES.flatMap((theme: Theme) => [
        lookOf(theme, "light"),
        lookOf(theme, "dark"),
      ])}
    </Figure>
  );
}

export { ThemesCompared };
