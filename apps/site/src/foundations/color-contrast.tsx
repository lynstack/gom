import type { ReactElement, ReactNode } from "react";
import { ByScheme } from "@/foundations/by-scheme.tsx";
import { EDGE } from "@core/checks/pairings.ts";
import { Figure } from "@/foundations/figure.tsx";
import type { Measured } from "@/foundations/theme-values.ts";
import type { Theme } from "@/theme/themes.ts";
import { measuredIn } from "@/foundations/theme-values.ts";

/** How many digits a contrast is written with after its point. */
const DIGITS = 2;

/** A contrast as the page writes it: `7.52:1`. */
function written(ratio: number): string {
  return `${ratio.toFixed(DIGITS)}:1`;
}

/** What shows the pair: letters for text, and a ring for an edge or a mark, in the color that is drawn, on its ground. */
function sampleOf(pair: Measured): ReactNode {
  return (
    <span
      aria-hidden="true"
      className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border text-sm font-semibold"
      style={{
        backgroundColor: `var(--${pair.on})`,
        color: `var(--${pair.drawn})`,
      }}
    >
      {pair.least === EDGE ? (
        <span className="size-4 rounded-full border-2 border-current" />
      ) : (
        "Aa"
      )}
    </span>
  );
}

/** The contrast of the pair in the color scheme of the page, beside the least it must have. */
function ratioOf(pair: Measured): ReactNode {
  return (
    <span className="text-muted-foreground">
      <span className="font-mono font-medium text-foreground">
        <ByScheme>
          {{
            dark: written(pair.ratio.dark),
            light: written(pair.ratio.light),
          }}
        </ByScheme>
      </span>{" "}
      of {pair.least}:1
    </span>
  );
}

/** One pair: its sample, what is drawn on what, and its contrast. */
function pairOf(pair: Measured): ReactElement {
  const name = `${pair.drawn} on ${pair.on}`;
  return (
    <li className="flex min-w-0 items-center gap-3" data-pair={name} key={name}>
      {sampleOf(pair)}
      <span className="grid min-w-0 gap-0.5 text-xs/5">
        <span className="truncate font-mono">{name}</span>
        {ratioOf(pair)}
      </span>
    </li>
  );
}

/**
 * The measured contrast of each pair of tokens that the components draw
 * together on a plain ground, in the theme and the color scheme of the
 * page: text first, which needs 4.5:1, then edges, rings and marks,
 * which need 3:1. The numbers are computed when the site is built, with
 * the color math and the list of pairs that the checks of a theme use.
 */
function ColorContrast(props: { readonly theme: Theme }): ReactNode {
  const pairs = measuredIn(props.theme).toSorted(
    (one: Measured, other: Measured) => other.least - one.least,
  );
  return (
    <Figure
      caption="Measured when the site is built, by the same color math and list of pairs as the theme tests. Text needs 4.5:1; an edge, a focus ring or a mark needs 3:1."
      name="color-contrast"
    >
      <ul className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
        {pairs.map((pair: Measured) => pairOf(pair))}
      </ul>
    </Figure>
  );
}

export { ColorContrast };
