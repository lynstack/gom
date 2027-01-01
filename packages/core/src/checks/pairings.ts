/**
 * The pairs of color tokens that the components draw together, each with
 * the least contrast it must have: what a theme is measured at.
 */

/** What something is drawn on: a surface, with a tint of a token laid over it or without. */
interface Ground {
  readonly surface: string;
  /** The token laid over the surface, and how opaque, 0 to 1: `bg-primary/10` is 0.1. */
  readonly tint?: { readonly alpha: number; readonly token: string };
}

/** A token that is drawn, each ground it is drawn on, and the least contrast between them. */
interface Pairing {
  readonly drawn: string;
  readonly least: number;
  readonly on: readonly Ground[];
}

/** The least contrast of text against what it is drawn on (WCAG 1.4.3). */
const TEXT = 4.5;
/** The least contrast of a control's edge, a focus ring or a mark that tells apart (WCAG 1.4.11). */
const EDGE = 3;

/** The surfaces a page is made of: anything may be drawn on each. */
const SURFACES = ["background", "card", "popover"] as const;

/** How opaque a token is laid under text, its own color or the page's: `hover:bg-primary/10`. */
const UNDER_TEXT = 0.1;
/** How opaque `muted` is laid on the header of a data table, and on a row of it when hovered. */
const HOVERED_ROW = 0.5;
/** How opaque `background` is laid on a tooltip, under text of its own color: `bg-background/20`. */
const UNDER_INVERTED_TEXT = 0.2;
/** How opaque a fill is laid when hovered, under its foreground: `hover:bg-primary/90`. */
const HOVERED_FILL = 0.9;
/** How opaque `primary` is laid under its own text when what it tints is hovered: `hover:bg-primary/15`. */
const HOVERED_TINT = 0.15;
/** How opaque a pale fill is laid when hovered, under its foreground: `hover:bg-success/80`. */
const HOVERED_PALE_FILL = 0.8;

function plain(surfaces: readonly string[]): readonly Ground[] {
  return surfaces.map((surface: string): Ground => ({ surface }));
}

function tinted(token: string, alpha: number): readonly Ground[] {
  return SURFACES.map((surface: string): Ground => ({
    surface,
    tint: { alpha, token },
  }));
}

/** A fill with the color of what is drawn on it: `x-foreground` on `x`. */
function filled(fill: string): Pairing {
  return { drawn: `${fill}-foreground`, least: TEXT, on: plain([fill]) };
}

/** A color that fills, hovers at 90%, and reads as text on every surface and on its own 10% tint. */
function fillAndText(token: string): readonly Pairing[] {
  return [
    filled(token),
    {
      drawn: `${token}-foreground`,
      least: TEXT,
      on: tinted(token, HOVERED_FILL),
    },
    {
      drawn: token,
      least: TEXT,
      on: [...plain(SURFACES), ...tinted(token, UNDER_TEXT)],
    },
  ];
}

/** The colors that tell people apart: a ring, a caret, a mark. */
const IDENTITIES = [
  "identity-1",
  "identity-2",
  "identity-3",
  "identity-4",
  "identity-5",
];

/**
 * Every pair of the tokens that a component draws together. A recipe that
 * lays a token at another opacity, or draws text or the focus ring on
 * another ground, adds its pair here: the recipes' tests fail for a tint
 * (`theme-checks.ts`) and for a ring's ground (`ring-checks.ts`) that is
 * not.
 */
const PAIRINGS: readonly Pairing[] = [
  { drawn: "foreground", least: TEXT, on: plain([...SURFACES, "muted"]) },
  // A tooltip turns the page: its fill is the page's text.
  { drawn: "background", least: TEXT, on: plain(["foreground"]) },
  // A key in a tooltip is a tint of the page on that fill.
  {
    drawn: "background",
    least: TEXT,
    on: [
      {
        surface: "foreground",
        tint: { alpha: UNDER_INVERTED_TEXT, token: "background" },
      },
    ],
  },
  {
    drawn: "muted-foreground",
    least: TEXT,
    on: plain([...SURFACES, "muted", "accent", "secondary"]),
  },
  ...["card", "popover", "secondary", "accent"].map((fill: string) =>
    filled(fill),
  ),
  ...["success", "warning", "highlight"].map((fill: string) => filled(fill)),
  ...["primary", "destructive"].flatMap((token: string) => fillAndText(token)),
  { drawn: "primary", least: TEXT, on: plain(["muted"]) },
  // The buttons that say a state, hovered.
  { drawn: "primary", least: TEXT, on: tinted("primary", HOVERED_TINT) },
  ...["success", "warning"].map((fill: string): Pairing => ({
    drawn: `${fill}-foreground`,
    least: TEXT,
    on: tinted(fill, HOVERED_PALE_FILL),
  })),
  // The words of a choice that holds, on its tint: `has-checked:bg-primary/10`.
  ...["foreground", "muted-foreground"].map((drawn: string): Pairing => ({
    drawn,
    least: TEXT,
    on: tinted("primary", UNDER_TEXT),
  })),
  // The words of a data table's header, and of a row that is hovered.
  ...["foreground", "muted-foreground"].map((drawn: string): Pairing => ({
    drawn,
    least: TEXT,
    on: tinted("muted", HOVERED_ROW),
  })),
  // The box of its checkbox, the edge that is dragged, and the ring on
  // either tint of a row.
  { drawn: "input", least: EDGE, on: tinted("muted", HOVERED_ROW) },
  {
    drawn: "ring",
    least: EDGE,
    on: [...tinted("muted", HOVERED_ROW), ...tinted("primary", UNDER_TEXT)],
  },
  ...["input", "ring"].map((drawn: string): Pairing => ({
    drawn,
    least: EDGE,
    on: plain(SURFACES),
  })),
  // The ring where a recipe draws it on a fill: around the button that
  // closes a banner, inside the item of a menu that the keys are on, and
  // inside the button that removes a chip.
  {
    drawn: "ring",
    least: EDGE,
    on: plain(["success", "warning", "muted", "accent", "secondary"]),
  },
  { drawn: "ring", least: EDGE, on: tinted("destructive", UNDER_TEXT) },
  // The detail of a row that deletes, hovered.
  {
    drawn: "muted-foreground",
    least: TEXT,
    on: tinted("destructive", UNDER_TEXT),
  },
  { drawn: "success-foreground", least: EDGE, on: plain(["card", "popover"]) },
  { drawn: "warning-foreground", least: EDGE, on: plain(["popover"]) },
  // The ring of an avatar, between its own fill, `card`, and the surface
  // around it.
  ...IDENTITIES.map((drawn: string): Pairing => ({
    drawn,
    least: EDGE,
    on: plain(SURFACES),
  })),
];
const PERCENT = 100;

/** A ground in words: `card`, or `primary at 10% over card`. */
function describeGround(ground: Ground): string {
  return ground.tint === undefined
    ? ground.surface
    : `${ground.tint.token} at ${ground.tint.alpha * PERCENT}% over ${ground.surface}`;
}

export { EDGE, PAIRINGS, PERCENT, SURFACES, describeGround };
export type { Ground, Pairing };
