/**
 * Where the recipes draw the focus ring, read from their classes, and
 * whether the themes measure the ring there. A ring that stands away
 * from its part is drawn on what holds the part, and one inside its edge
 * on the part's own fill: the classes say which, and what each part
 * fills with. They do not say which part holds which, so that is stated
 * beside them (`ring-holders.ts`).
 */
import {
  EDGE,
  PAIRINGS,
  PERCENT,
  SURFACES,
  describeGround,
} from "./pairings.ts";
import type { Ground, Pairing } from "./pairings.ts";
import type { Parts } from "./recipe-conflicts.ts";

/** The parts that hold a part, the nearest first, by the name of the part. */
type Holders = Readonly<Record<string, readonly string[]>>;

/** The ring's color on an outline, under any variant, with the opacity it is written at. */
const RING = /(?:^|:)outline-ring(?<alpha>\/\S+)?$/u;
/** An offset under zero: the ring is inside the edge of its part. */
const INSIDE = /(?:^|:)-outline-offset-/u;
/** A fill, with the variants it is under, if any. */
const FILL =
  /^(?<variants>.*:)?bg-(?<token>[a-z0-9-]+)(?:\/(?<percent>\d+))?$/u;

/** The only part of a recipe of one element, which nothing of its recipe holds. */
const ELEMENT = "element";

function wordsOf(classes: string): readonly string[] {
  return classes.split(/\s+/u).filter((name: string) => name !== "");
}

function drawsRing(classes: string): boolean {
  return wordsOf(classes).some((name: string) => RING.test(name));
}

/** What a part fills with: each ground its fills make, and whether one of them is there at rest, under no variant. */
interface Fills {
  readonly atRest: boolean;
  readonly grounds: readonly Ground[];
}

/** The grounds that a fill of `token` makes: itself, or its tint over each surface of a page. */
function groundsOfFill(
  token: string,
  percent: string | undefined,
): readonly Ground[] {
  if (percent === undefined) {
    return [{ surface: token }];
  }
  const tint = { alpha: Number(percent) / PERCENT, token };
  return SURFACES.map((surface: string): Ground => ({ surface, tint }));
}

function fillsOf(classes: string, tokens: readonly string[]): Fills {
  const fills = wordsOf(classes).flatMap((name: string): readonly Fills[] => {
    const { percent, token, variants } = FILL.exec(name)?.groups ?? {};
    return token === undefined || !tokens.includes(token)
      ? []
      : [
          {
            atRest: variants === undefined,
            grounds: groundsOfFill(token, percent),
          },
        ];
  });
  return {
    atRest: fills.some((fill: Fills) => fill.atRest),
    grounds: fills.flatMap((fill: Fills) => fill.grounds),
  };
}

/**
 * What a ring is drawn on, given the parts it may stand on, the nearest
 * first: each fill of each, up to the first part that is filled at rest,
 * and the surfaces of a page where none is.
 */
function groundsOn(
  chain: readonly string[],
  parts: ReadonlyMap<string, string>,
  tokens: readonly string[],
): readonly Ground[] {
  const grounds: Ground[] = [];
  for (const part of chain) {
    const fills = fillsOf(parts.get(part) ?? "", tokens);
    grounds.push(...fills.grounds);
    if (fills.atRest) {
      return grounds;
    }
  }
  return [...grounds, ...SURFACES.map((surface: string) => ({ surface }))];
}

function measured(ground: Ground): boolean {
  const name = describeGround(ground);
  return PAIRINGS.some(
    (pairing: Pairing) =>
      pairing.drawn === "ring" &&
      pairing.least >= EDGE &&
      pairing.on.some((on: Ground) => describeGround(on) === name),
  );
}

/** One selection of a recipe: the classes of each of its parts, with what holds them and the color tokens. */
interface Drawn {
  readonly holders: Holders;
  readonly parts: ReadonlyMap<string, string>;
  readonly tokens: readonly string[];
}

/** The faults of what is said to hold `part`: nothing where it is one of several, or a name that is no part. */
function faultsOfHolders(part: string, drawn: Drawn): readonly string[] {
  const held = drawn.holders[part];
  if (held === undefined) {
    return part === ELEMENT
      ? []
      : [`${part}: draws a ring, and nothing says what holds it`];
  }
  return held
    .filter((holder: string) => !drawn.parts.has(holder))
    .map((holder: string) => `${part}: ${holder}, said to hold it, is no part`);
}

/** The faults of the ring that `part` draws with `classes`, in one selection. */
function faultsOfRing(
  part: string,
  classes: string,
  drawn: Drawn,
): readonly string[] {
  const words = wordsOf(classes);
  const held = drawn.holders[part] ?? [];
  const chain = words.some((name: string) => INSIDE.test(name))
    ? [part, ...held]
    : held;
  return [
    ...words
      .filter(
        (name: string) => RING.exec(name)?.groups?.["alpha"] !== undefined,
      )
      .map((name: string) => `${part}: ${name} lays the ring at an opacity`),
    ...faultsOfHolders(part, drawn),
    ...groundsOn(chain, drawn.parts, drawn.tokens)
      .filter((ground: Ground) => !measured(ground))
      .map(
        (ground: Ground) =>
          `${part}: no pairing measures ring on ${describeGround(ground)}`,
      ),
  ];
}

/**
 * One line for each fault of the focus rings of a recipe, empty when it
 * has none: a ground a ring is drawn on whose pair with `ring` the
 * pairings do not hold, at 3:1 or more; a ring laid at an opacity; a part
 * of several that draws a ring while `holders` does not name it; and a
 * name in `holders` that is no part, or a part that draws no ring.
 *
 * A ring is an `outline-ring` under any variant. With an offset under
 * zero it stands on its part's fills, and on what holds the part where
 * the part has no fill at rest; with any other, on what holds the part.
 * A fill is counted whatever its variant, so a ground may be one that
 * the ring never meets: its pair is measured all the same.
 *
 * @param selections The classes of each part, for each selection of the
 *   recipe's variants (`partsOfRecipe`).
 * @param holders For each part that draws a ring, the parts that hold
 *   it, the nearest first. Empty for a part that stands on the page.
 * @param tokens The color tokens, by which a fill is told from any other
 *   class that starts with `bg-`.
 */
function ringFaults(
  selections: readonly Parts[],
  holders: Holders,
  tokens: readonly string[],
): readonly string[] {
  const drawing = new Set<string>();
  const faults = selections.flatMap((selection: Parts) => {
    const drawn = { holders, parts: new Map(selection), tokens };
    return selection
      .filter(([, classes]: readonly [string, string]) => drawsRing(classes))
      .flatMap(([part, classes]: readonly [string, string]) => {
        drawing.add(part);
        return faultsOfRing(part, classes, drawn);
      });
  });
  const idle = Object.keys(holders)
    .filter((part: string) => !drawing.has(part))
    .map((part: string) => `${part}: is said to be held, and draws no ring`);
  return [...new Set([...faults, ...idle])];
}

export { ringFaults };
export type { Holders };
