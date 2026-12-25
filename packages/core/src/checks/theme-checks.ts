/**
 * What a theme must hold, checked on its file as text: a value for every
 * color token in each scheme, each one that sRGB holds, and each pair at
 * the contrast it is drawn with. A token may be written with an alpha, as
 * `scrim` is and as shadcn/ui writes `border` and `input` in dark, unless
 * something is measured on it.
 */
import type { Ground, Pairing } from "./pairings.ts";
import { PAIRINGS, PERCENT, describeGround } from "./pairings.ts";
import {
  alphaOf,
  contrast,
  inSrgbGamut,
  isColor,
  over,
} from "#src/color/color.ts";

/**
 * A theme as its file writes it: the variables of `:root`, and those of
 * `.dark`, each by its name without `--`.
 */
interface Theme {
  readonly dark: ReadonlyMap<string, string>;
  readonly light: ReadonlyMap<string, string>;
}

/** Each opacity, 0 to 1, that the pairings lay `token` at. */
function measuredAlphas(token: string): readonly number[] {
  const alphas = PAIRINGS.flatMap((pairing: Pairing) => pairing.on).flatMap(
    (ground: Ground) =>
      ground.tint?.token === token ? [ground.tint.alpha] : [],
  );
  return [...new Set(alphas)];
}

/** The named groups of a match, each absent when its group took no part. */
type Groups = Readonly<Record<string, string | undefined>>;

/** The named groups of each match of `pattern`, which is global, in `text`. */
function groupsIn(text: string, pattern: Readonly<RegExp>): readonly Groups[] {
  const found: Groups[] = [];
  for (const match of text.matchAll(pattern)) {
    found.push({ ...match.groups });
  }
  return found;
}

/**
 * The classes that draw a token at an opacity which no pairing measures,
 * on purpose: each shows a control that is disabled, which WCAG 1.4.3 and
 * 1.4.11 leave out. A class is spared only here, whole, with its
 * variants.
 */
const DISABLED_ON_PURPOSE: ReadonlySet<string> = new Set([
  // The edge of the box of a checkbox and of a radio that is disabled.
  "in-disabled:border-input/50",
]);

/** A class that gives a color token an opacity: `hover:bg-primary/90` is `bg`, `primary` and `90`. */
interface Tint {
  /** What follows the slash, as written: a number of percent, or anything else. */
  readonly opacity: string;
  readonly token: string;
  /** What the token colors: `bg`, `text`, `border-s`. */
  readonly utility: string;
}

/**
 * The token of `tokens` that `colored` ends with, after a hyphen, or
 * nothing. The longest: `text-muted-foreground` colors with
 * `muted-foreground`, not with `foreground`.
 */
function tokenEnding(
  colored: string,
  tokens: readonly string[],
): string | undefined {
  let longest: string | undefined;
  for (const name of tokens) {
    if (colored.endsWith(`-${name}`) && name.length > (longest?.length ?? 0)) {
      longest = name;
    }
  }
  return longest;
}

/**
 * The tint that `className` writes of one of `tokens`, or nothing when it
 * gives none an opacity, as `text-xs/4.5` and `w-1/2` do not.
 */
function tintOf(
  className: string,
  tokens: readonly string[],
): Tint | undefined {
  const written = className.slice(className.lastIndexOf(":") + 1);
  const { colored = "", opacity = "" } =
    /^(?<colored>.*)\/(?<opacity>[^/]*)$/u.exec(written)?.groups ?? {};
  const token = tokenEnding(colored, tokens);
  return token === undefined
    ? undefined
    : { opacity, token, utility: colored.slice(0, -`-${token}`.length) };
}

/**
 * Whether a pairing measures `tint`: a token laid as a ground, `bg-`, at
 * an opacity that one lists. An opacity that is no number of percent, as
 * `[0.9]` or `(--opacity)`, is none of them.
 */
function isMeasured(tint: Tint): boolean {
  return (
    tint.utility === "bg" &&
    measuredAlphas(tint.token).includes(Number(tint.opacity) / PERCENT)
  );
}

/**
 * Each opacity that `classes` give one of `tokens` and that no pairing
 * measures, as `bg-primary/12` or `text-foreground/40`, without its
 * variants: a tint shows what is under it, so its contrast is only known
 * once measured. The pairings measure a token laid as a ground, with
 * `bg-`. One that is drawn at an opacity, as text, an edge or a ring is,
 * has no pairing: it is found, unless it shows a control that is disabled
 * and `DISABLED_ON_PURPOSE` lists its class.
 */
function unmeasuredTints(
  classes: string,
  tokens: readonly string[],
): readonly string[] {
  const written = classes
    .split(/\s+/u)
    .flatMap((className: string): readonly string[] => {
      const tint = tintOf(className, tokens);
      return tint === undefined ||
        isMeasured(tint) ||
        DISABLED_ON_PURPOSE.has(className)
        ? []
        : [`${tint.utility}-${tint.token}/${tint.opacity}`];
    });
  return [...new Set(written)];
}

/** The variables that `block` declares, by their name without `--`. */
function valuesIn(block: string): ReadonlyMap<string, string> {
  return new Map(
    groupsIn(block, /--(?<name>[a-z0-9-]+)\s*:\s*(?<value>[^;}]+)/gu).flatMap(
      ({ name, value }: Groups) =>
        name === undefined || value === undefined
          ? []
          : [[name, value.trim()] as const],
    ),
  );
}

/** What is between the braces of each rule of `css` whose selector is exactly `selector`. */
function rulesOf(css: string, selector: string): string {
  return groupsIn(
    css.replaceAll(/\/\*[\s\S]*?\*\//gu, ""),
    /(?<written>[^{}]+)\{(?<body>[^{}]*)\}/gu,
  )
    .filter(({ written }: Groups) => written?.trim() === selector)
    .map(({ body }: Groups) => body ?? "")
    .join("\n");
}

/**
 * The theme that the CSS of a theme file writes, in shadcn/ui's form: the
 * variables of `:root` for light, and of `.dark` for dark.
 */
function themeOf(css: string): Theme {
  return {
    dark: valuesIn(rulesOf(css, ".dark")),
    light: valuesIn(rulesOf(css, ":root")),
  };
}

/**
 * The name of each color token that the library's stylesheet maps to a
 * Tailwind color (`--color-card: var(--card)`), in its order.
 */
function colorTokensOf(stylesheet: string): readonly string[] {
  return groupsIn(
    stylesheet,
    /--color-(?<name>[a-z0-9-]+)\s*:\s*var\(--\k<name>\)/gu,
  ).flatMap(({ name }: Groups) => name ?? []);
}

/** Each token that a pairing draws something on: what is measured on it is measured on its own color. */
const GROUNDS: ReadonlySet<string> = new Set(
  PAIRINGS.flatMap((pairing: Pairing) =>
    pairing.on.map((ground: Ground) => ground.surface),
  ),
);

/**
 * One line for each token that `values` gives no color, one that sRGB
 * does not hold, or, where a pairing draws on it, one that shows what is
 * under it.
 */
function valueProblems(
  values: ReadonlyMap<string, string>,
  tokens: readonly string[],
): readonly string[] {
  return tokens.flatMap((token: string): readonly string[] => {
    const value = values.get(token);
    if (value === undefined) {
      return [`--${token} has no value`];
    }
    if (!isColor(value)) {
      return [`--${token} is ${value}, which is not hex or OKLCH`];
    }
    if (!inSrgbGamut(value)) {
      return [`--${token} is ${value}, which sRGB does not hold`];
    }
    return GROUNDS.has(token) && alphaOf(value) < 1
      ? [
          `--${token} is ${value}, which shows what is under it: text and edges are measured on it, so it must hide it`,
        ]
      : [];
  });
}

/**
 * The color of `ground` in hex, or nothing when a token it names has no
 * color, or its surface shows what is under it. A tint that is written
 * with an alpha of its own is laid at both.
 */
function colorOf(
  ground: Ground,
  values: ReadonlyMap<string, string>,
): string | undefined {
  const surface = values.get(ground.surface);
  if (surface === undefined || !isColor(surface) || alphaOf(surface) < 1) {
    return undefined;
  }
  if (ground.tint === undefined) {
    return surface;
  }
  const tint = values.get(ground.tint.token);
  return tint === undefined || !isColor(tint)
    ? undefined
    : over(tint, surface, ground.tint.alpha * alphaOf(tint));
}

const DIGITS = 2;

/** What is drawn, in words: `input`, or `input at 15%` for a color written with that alpha. */
function describeDrawn(token: string, color: string): string {
  const alpha = alphaOf(color);
  return alpha < 1 ? `${token} at ${Math.round(alpha * PERCENT)}%` : token;
}

/**
 * One line for each pair of `values` under its least contrast. A color
 * that is drawn with an alpha is measured as the page blends it over
 * what it is drawn on. A pair that names a token with no color, or a
 * surface that shows what is under it, is skipped: `valueProblems` has
 * the line for it.
 */
function contrastProblems(
  values: ReadonlyMap<string, string>,
): readonly string[] {
  return PAIRINGS.flatMap((pairing: Pairing) =>
    pairing.on.flatMap((ground: Ground): readonly string[] => {
      const drawn = values.get(pairing.drawn);
      const under = colorOf(ground, values);
      if (drawn === undefined || under === undefined || !isColor(drawn)) {
        return [];
      }
      const ratio = contrast(over(drawn, under), under);
      return ratio >= pairing.least
        ? []
        : [
            `${describeDrawn(pairing.drawn, drawn)} on ${describeGround(ground)} is ${ratio.toFixed(DIGITS)}:1, under ${pairing.least}:1`,
          ];
    }),
  );
}

/**
 * One line for each fault of `theme`, empty when it has none: a token of
 * `tokens` with no color in a scheme, a color that sRGB does not hold, a
 * surface that shows what is under it, and a pair under its contrast. It
 * names the token of each, and throws for none. Variables that are no
 * token of ours, as a theme written for shadcn/ui carries, are left
 * alone.
 */
function themeProblems(
  theme: Theme,
  tokens: readonly string[],
): readonly string[] {
  return (["light", "dark"] as const).flatMap((scheme: "dark" | "light") =>
    [
      ...valueProblems(theme[scheme], tokens),
      ...contrastProblems(theme[scheme]),
    ].map((problem: string) => `${scheme}: ${problem}`),
  );
}

export { colorTokensOf, themeOf, themeProblems, tintOf, unmeasuredTints };
export type { Theme };
