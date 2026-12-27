import type { ReactElement, ReactNode } from "react";
import type { Scheme, Theme } from "@/theme/themes.ts";
import { THEMES } from "@/theme/themes.ts";
import { buttonRecipe } from "@lynstack/gom-react/button";
import { iconButtonRecipe } from "@lynstack/gom-react/icon-button";
import { lineIcon } from "@/chrome/icons.tsx";
import { scopeOf } from "@/theme/theme-scope.tsx";

/** The fills that a look of a theme is shown by, each as the class that draws it. */
const FILLS = [
  "bg-primary",
  "bg-accent",
  "bg-success",
  "bg-warning",
  "bg-destructive",
] as const;

/** One theme in one color scheme, whatever the page's: its name, a few of its fills and its main button. */
function lookOf(theme: Theme, scheme: Scheme): ReactElement {
  return (
    <div
      className={`${scopeOf(theme, scheme)} rounded-xl border border-border bg-background p-3 text-foreground`}
      key={`${theme} ${scheme}`}
    >
      <p className="text-xs font-medium capitalize">
        {theme} <span className="text-muted-foreground">{scheme}</span>
      </p>
      <div className="mt-2.5 flex items-center gap-1.5">
        {FILLS.map((fill: string) => (
          <span
            className={`size-4 rounded-full border border-border ${fill}`}
            key={fill}
          />
        ))}
      </div>
    </div>
  );
}

/** Each theme of the library in light and in dark, side by side. */
function themesPicture(): ReactNode {
  return (
    <div className="grid w-full max-w-80 grid-cols-2 gap-2.5">
      {THEMES.flatMap((theme: Theme) => [
        lookOf(theme, "light"),
        lookOf(theme, "dark"),
      ])}
    </div>
  );
}

/** A control 32 px tall inside the 44 px that a touch screen gives it, beside a button with its focus ring. */
function touchPicture(): ReactNode {
  return (
    <div className="flex items-center gap-10">
      <span className="relative flex size-11 items-center justify-center rounded-lg border border-dashed border-input">
        <span className={iconButtonRecipe({ size: "sm", variant: "outline" })}>
          {lineIcon("M8 3.5v9M3.5 8h9")}
        </span>
        <span className="absolute top-full mt-2 font-mono text-[0.6875rem] whitespace-nowrap text-muted-foreground">
          44 px
        </span>
      </span>
      <span className="relative">
        <span
          className={buttonRecipe({
            className: "outline-2 outline-offset-2 outline-ring",
            variant: "primary",
          })}
        >
          Save changes
        </span>
        <span className="absolute inset-x-0 top-full mt-3 text-center font-mono text-[0.6875rem] whitespace-nowrap text-muted-foreground">
          focus ring
        </span>
      </span>
    </div>
  );
}

/** Letters that stack a tone mark on a vowel's own mark, large, in the typeface of the library. */
function vietnamesePicture(): ReactNode {
  return (
    <div className="text-center">
      <p className="text-5xl/16 font-semibold tracking-tight" lang="vi">
        Ấ Ễ ỗ ự
      </p>
      <p className="mt-1 font-mono text-[0.6875rem] text-muted-foreground">
        Be Vietnam Pro
      </p>
    </div>
  );
}

export { themesPicture, touchPicture, vietnamesePicture };
