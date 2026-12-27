import type { ReactElement, ReactNode } from "react";
import { colorTokens, writtenOf } from "@/foundations/theme-values.ts";
import { ByScheme } from "@/foundations/by-scheme.tsx";
import { Figure } from "@/foundations/figure.tsx";
import type { Theme } from "@/theme/themes.ts";

/** What ends the name of the token that is drawn on a fill. */
const ON_FILL = "-foreground";

/** The page's own surface, whose text is `foreground`: the one pair that is not named `x` and `x-foreground`. */
const PAGE = "background";

/** The token that is drawn on the fill `token`, or nothing for a token that nothing is named for. */
function drawnOn(token: string, tokens: readonly string[]): string | undefined {
  const drawn = token === PAGE ? "foreground" : `${token}${ON_FILL}`;
  return tokens.includes(drawn) ? drawn : undefined;
}

/** The name of a token and what the theme gives it in the color scheme of the page. */
function valueOf(theme: Theme, token: string): ReactElement {
  return (
    <span
      className="grid gap-x-4 sm:grid-cols-[13rem_minmax(0,1fr)]"
      key={token}
    >
      <span className="font-medium">--{token}</span>
      <span className="text-muted-foreground">
        <ByScheme>{writtenOf(theme, token)}</ByScheme>
      </span>
    </span>
  );
}

/** One token, or a fill with the token that is drawn on it: a swatch in its colors, beside each name and its value. */
function swatchOf(
  theme: Theme,
  token: string,
  drawn: string | undefined,
): ReactElement {
  return (
    <li
      className="flex min-w-0 items-center gap-4 border-border py-2.5 not-first:border-t"
      data-token={token}
      key={token}
    >
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border text-sm font-semibold"
        style={{
          backgroundColor: `var(--${token})`,
          color: drawn === undefined ? undefined : `var(--${drawn})`,
        }}
      >
        {drawn === undefined ? undefined : "Aa"}
      </span>
      <span className="grid min-w-0 flex-1 gap-0.5 font-mono text-xs/5">
        {valueOf(theme, token)}
        {drawn === undefined ? undefined : valueOf(theme, drawn)}
      </span>
    </li>
  );
}

/**
 * A swatch for every color token, in the theme and the color scheme of
 * the page: a fill with the token that is drawn on it, then each token
 * that stands alone. Each value is read from the theme's file when the
 * site is built.
 */
function ColorTokens(props: { readonly theme: Theme }): ReactNode {
  const tokens = colorTokens();
  const drawn = new Set(
    tokens.flatMap((token: string) => drawnOn(token, tokens) ?? []),
  );
  return (
    <Figure
      caption={`Every color token of the ${props.theme} theme, in the color scheme of this page. Switch the theme or the color scheme in the header to see the other values.`}
      name="color-tokens"
    >
      <ul className="rounded-xl border border-border bg-card px-4">
        {tokens
          .filter((token: string) => !drawn.has(token))
          .map((token: string) =>
            swatchOf(props.theme, token, drawnOn(token, tokens)),
          )}
      </ul>
    </Figure>
  );
}

export { ColorTokens };
