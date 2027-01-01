# Color

Every color is a token: shadcn/ui's set, plus a few of Gốm's own, with a
value for each in light and dark mode of every theme.

## Tokens

The tokens are shadcn/ui's: the same names, the same structure and the
same file format, with a few additions that follow the same pattern. A
theme here is a shadcn/ui theme with those tokens added, and a theme
written for shadcn/ui works here once it sets them too and passes the
theme check ([Bring your own theme](#bring-your-own-theme)).

This is the token set that most published themes and theming tools
target, and the one that coding agents already know. A custom set, or
shadcn/ui's names in another structure, could exchange a theme with none
of them.

<ColorTokens />

| Token                               | For                                                                               |
| ----------------------------------- | --------------------------------------------------------------------------------- |
| `background`, `foreground`          | The page, and text on it                                                          |
| `card`, `card-foreground`           | A raised surface                                                                  |
| `popover`, `popover-foreground`     | The surface of an overlay                                                         |
| `primary`, `primary-foreground`     | The main action; also text and icons in the brand color                           |
| `secondary`, `secondary-foreground` | The quiet button beside a primary one                                             |
| `muted`, `muted-foreground`         | A quiet fill (a track, a code block), and secondary text                          |
| `accent`, `accent-foreground`       | A hovered or selected item                                                        |
| `destructive`                       | A destructive action, and an error                                                |
| `border`                            | A line that separates and marks no control                                        |
| `input`                             | The border of a control                                                           |
| `ring`                              | The focus ring                                                                    |
| `destructive-foreground`            | Added: the foreground on `destructive`, which shadcn/ui no longer names           |
| `success`, `success-foreground`     | Added: a success                                                                  |
| `warning`, `warning-foreground`     | Added: something to notice that is not an error                                   |
| `highlight`, `highlight-foreground` | Added: what is happening now (the sentence being read, a search match)            |
| `scrim`                             | Added: the backdrop that dims the page behind a modal                             |
| `identity-1` to `identity-5`        | Added: telling users apart, as shadcn/ui has `chart-1` to `chart-5`               |
| `qr`, `qr-foreground`               | Added: a [QR code](../components/qr-code.md), white and black. No theme sets them |

- **Structure.** A token is a CSS variable on `:root` for light and on
  `.dark` for dark, in OKLCH, and `@theme inline` maps it to a Tailwind
  color (`--color-background: var(--background)`). The `dark` variant
  follows the `.dark` class (`@custom-variant dark`), for an app that
  needs it. A component never writes `dark:`: the tokens carry both
  color schemes.
- **Fill and foreground.** A color that fills comes with the color of
  what is rendered on it, `x` and `x-foreground`. A new color is a new
  pair, named for what it is for, with a value in both color schemes of
  every theme.
- **`qr` and `qr-foreground` are fixed.** They are the one pair that the
  library's stylesheet sets itself, the same in both color schemes:
  many scanners read only a dark code on a light ground.
- **A tint is an opacity of a token**, never a token of its own:
  `bg-primary/10` under a selected item in the brand color, such as a
  card of a radio group or a segment, `bg-destructive/10` under an
  error. `accent` is the fill of a hovered or selected item: a step
  darker than `secondary` and `muted` in light mode, a step lighter in
  dark mode, so that every neutral control hovers to the same fill.
- **`primary` also works as text** on every surface, in both color
  schemes. In dark mode it turns light, with a dark
  `primary-foreground`.
- **Color is never the only signal**: a state also changes a shape, an
  icon or a label.

## Contrast

Text has a contrast of at least 4.5:1 against its background, and the
border of a control and the focus ring at least 3:1 against the surface,
in each color scheme of each theme (WCAG 2.2 AA).

<ColorContrast />

The theme tests enforce it: they list the pairs, blend a tint over its
surface before they measure, and read any theme file
([Development](../development.md)). A recipe that renders a new pair, or
uses a token at a new opacity, adds it to that list. The recipe tests
enforce two more rules. They fail for a token given an opacity that the
list does not contain, whatever it colors: a fill is measured where the
list uses it as a tint, and text, a border or a ring at an opacity has
no pair, so it is refused. Only the styles of a disabled control are
exempt, class by class, in the check's own list (`theme-checks.ts`):
WCAG requires no contrast of a disabled control. And they fail for a
focus ring on a fill whose pair with `ring` the list does not contain,
such as the ring of the close button of a
[Banner](../components/banner.md), which sits on the banner's fill. Text
on a new background is still added by hand.

In forced colors mode (Windows High Contrast) the browser replaces every
token with the user's own colors, and a shape drawn as an image keeps
the fill it was given. So there, and only there, a recipe may name a
system color, `CanvasText` for a foreground and `Canvas` for a
background: the icon of a [Toast](../components/toast.md) does, behind
`forced-colors:`, and so does a [Skeleton](../components/skeleton.md)
that stands for a line of text, which is clipped to a bar that no border
could follow.

What is selected is filled in `Highlight`, with `HighlightText` on it.
Where that fill holds text, the recipe adds `forced-color-adjust-none`,
or the browser lays a plate of its own behind the text, in the same
color as the text. The element then keeps every color it is given, so
its focus ring takes `Highlight` too.

## Themes

A theme is one CSS file: the variables of `:root` and of `.dark`. It
states every value: none is computed from a hue, because contrast is not
even across hues. There are three, `teal`, `jade` and `violet`
(`packages/core/themes`). Your app imports exactly one, after the
library's stylesheet. Every value is inside the sRGB gamut, so that a
wide-gamut screen shows what the contrast was measured on.

<ThemesCompared />

Your product's own tokens stay in your product, beside the theme it
imports.

### Bring your own theme

Your app may import a theme of its own in place of the library's: a
CSS file of the same form. [Theming](../guides/theming.md#write-your-own-theme)
has the steps, and how to check the contrast of the result. What the
check holds a theme to:

- It reads the [tokens](#tokens) and leaves the rest alone: `chart-*`
  and `sidebar-*`, which no component uses.
- A color is six-digit hex or `oklch()`, inside the sRGB gamut. It may
  have an alpha, as `scrim` has, and as shadcn/ui writes `border` and
  `input` in dark mode: it is measured as the page blends it, and
  reported so, as `dark: input at 15% on card is 1.58:1, under 3:1`.
- Only a color that something is rendered on must be opaque:
  `background`, `card`, `popover`, `foreground`, and each fill.

The stock theme of shadcn/ui does not pass as it is. Besides the
thirteen added variables, the check finds, among others, its `input`
under 3:1 against every surface in both color schemes, its `ring` under
3:1 in light mode, and its `destructive` outside the sRGB gamut.

## The scheme

The color scheme is light or dark mode. Your app sets the `.dark` class
on the document before the first paint, from the user's choice or the
system setting (`prefers-color-scheme`):
[Dark mode](../guides/dark-mode.md) has the script, and a switch for the
user.

## Browser support

Every browser that
[Tailwind 4 supports](https://tailwindcss.com/docs/compatibility): the
colors need OKLCH, and several components `:has()`.
[Browser support](../guides/browser-support.md) lists the versions, and
what is tested.
