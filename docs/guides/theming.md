# Theming

A theme is one CSS file that gives each color token a value for light
and for dark mode. Gốm ships three, `teal`, `jade` and `violet`. You can
adjust one, or write your own from a shadcn/ui theme. The corner radius
and the font are one variable each.

```css
@import "tailwindcss";
@import "@lynstack/gom-react/styles.css";
@import "@lynstack/gom-react/themes/violet.css";
```

Your app imports exactly one theme, after the library's stylesheet
([Installation](../start/installation.md)).

## What a theme sets

A theme sets 31 variables on `:root`, for light, and the same 31 on
`.dark`. They are shadcn/ui's variables, plus thirteen that shadcn/ui
does not have. Each becomes a Tailwind color in your app too: `bg-card`,
`text-muted-foreground`, `border-input`.

| Variables                                   | Used for                                                   |
| ------------------------------------------- | ---------------------------------------------------------- |
| `--background`, `--foreground`              | The page, and text on it                                   |
| `--card`, `--card-foreground`               | A raised surface                                           |
| `--popover`, `--popover-foreground`         | An overlay: a dialog, a menu, a popover                    |
| `--primary`, `--primary-foreground`         | The main action; also text and icons in the brand color    |
| `--secondary`, `--secondary-foreground`     | The quiet button beside a primary one                      |
| `--muted`, `--muted-foreground`             | A quiet fill, and secondary text                           |
| `--accent`, `--accent-foreground`           | What is hovered or selected                                |
| `--destructive`, `--destructive-foreground` | What deletes, and what failed. The foreground is Gốm's own |
| `--border`                                  | A line that separates                                      |
| `--input`                                   | The edge of a control                                      |
| `--ring`                                    | The focus ring                                             |
| `--success`, `--success-foreground`         | Gốm's own: what went well                                  |
| `--warning`, `--warning-foreground`         | Gốm's own: something to notice that is not a failure       |
| `--highlight`, `--highlight-foreground`     | Gốm's own: what is happening now, such as a match          |
| `--scrim`                                   | Gốm's own: what dims the page behind a dialog or a sheet   |
| `--identity-1` to `--identity-5`            | Gốm's own: the ring colors of an avatar                    |

[Color](../foundations/color.md) says what each token means and which
pairs must contrast.

## Change the brand color

Keep a shipped theme and override the variables of the brand color
after it, in both color schemes:

```css
@import "tailwindcss";
@import "@lynstack/gom-react/styles.css";
@import "@lynstack/gom-react/themes/teal.css";

:root {
  --primary: oklch(0.45 0.15 264);
  --ring: oklch(0.45 0.15 264);
}

.dark {
  --primary: oklch(0.8 0.1 264);
  --primary-foreground: oklch(0.22 0.05 264);
  --ring: oklch(0.8 0.1 264);
}
```

`--primary` is a fill under `--primary-foreground`, and it is also the
color of links, of selected tabs and of text in the brand color on every
surface. So it needs 4.5:1 against its foreground and against
`--background`, `--card` and `--popover`, and `--ring` needs 3:1 against
those surfaces. In dark mode that makes it a light color with a dark
foreground. [Check the contrast](#check-the-contrast) before you ship
it.

When your app reads the color from a setting or from a user, measure it
in code, with `@lynstack/gom-react/color`. It reads six-digit hex and
`oklch()`. `contrast` throws for any other form, and for a color with an
alpha under 1, so check both first:

```ts
import { alphaOf, contrast, isColor } from "@lynstack/gom-react/color";

/** Whether `color` reads as text on `surface`, an opaque color of your theme. */
export function readsOn(color: string, surface: string): boolean {
  return (
    isColor(color) && alphaOf(color) === 1 && contrast(color, surface) >= 4.5
  );
}
```

## Change the radius

Every corner is computed from `--radius`, which is `0.75rem` (12 px).
Set it after the library's stylesheet:

```css
:root {
  --radius: 0.375rem;
}
```

The scale from `rounded-xs` to `rounded-4xl` follows, in the components
and in your own classes
([What the stylesheet sets](../start/installation.md#what-the-stylesheet-sets)).
Pills and circles, such as a badge, a switch and an avatar, stay round.

## Change the font

Set `--font-sans`, and load the font yourself:
[Use another font](../start/installation.md#use-another-font).

## Write your own theme

A theme is a CSS file of the same form as
[`teal.css`](https://github.com/lynstack/gom/blob/main/packages/core/themes/teal.css):
a `:root` block and a `.dark` block. Import it in place of the shipped
one. A theme written for shadcn/ui is a start:

1. **Keep its variables.** Gốm reads the ones in the table above and
   ignores the rest, such as `--chart-*` and `--sidebar-*`. A `--radius`
   in the file replaces the library's.
2. **Add the thirteen that shadcn/ui does not have**, in `:root` and in
   `.dark`: `--destructive-foreground`, `--success`,
   `--success-foreground`, `--warning`, `--warning-foreground`,
   `--highlight`, `--highlight-foreground`, `--scrim` and `--identity-1`
   to `--identity-5`.
3. **Write each color as six-digit hex or as `oklch()`**, inside the
   sRGB gamut. A color may have an alpha, as `--scrim` does. A surface
   or a fill that something is drawn on must be opaque.
4. **Check the contrast**, below.

The stock shadcn/ui theme does not pass as it is: among other things its
`--input` is under 3:1 against every surface, so the edge of a text
field would be too faint.

## Check the contrast

Gốm's own themes are checked by a test: text has at least 4.5:1 against
what it is on, and the edge of a control and the focus ring at least
3:1, in both color schemes, for every pair of tokens the components
use, tints included.

The check is not in the published package yet. To run it on your theme
today, clone the repository, put your file in `packages/core/themes`,
and run the test:

```sh
git clone https://github.com/lynstack/gom.git
cd gom
pnpm install
cp ../my-theme.css packages/core/themes/
pnpm exec vitest run packages/core/src/checks/themes.test.ts
```

The test of your file lists each fault by color scheme:

```text
light: --scrim has no value
light: input on card is 1.33:1, under 3:1
```

A second test, which names the library's own themes, fails beside
it for any extra file: ignore that one.

## Limits

- **One theme per page.** The variables are on `:root` and `.dark`, so
  a page has one theme. There is no scoped theme for a part of a page.
- **Colors, radius and font only.** Heights, spacing, type sizes and
  motion are the same in every theme: they are not variables.
- **No per-component variables.** To change how one component looks, use
  its recipe on your own element: [Styling](styling.md).
- **No build-time check in your app.** A theme of your own is checked in
  a clone of the repository, as above.
