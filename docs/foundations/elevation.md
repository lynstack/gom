# Elevation

Elevation is what sits over what. A part of the page lies flat, with a
border; only what floats over the page casts a shadow.

## Heights

| Height   | Surface      | Shadow          | For                                                                                                     |
| -------- | ------------ | --------------- | ------------------------------------------------------------------------------------------------------- |
| The page | `background` | None            | The page                                                                                                |
| A part   | `card`       | None            | A card, a table in one, a banner                                                                        |
| Raised   | `card`       | `shadow-raised` | The selected segment of a `muted` [SegmentedControl](../components/segmented-control.md)                |
| Floating | `popover`    | `shadow-float`  | A menu, a popover, the list of a select or a combobox, a toast, the bar of the selected rows of a table |
| Modal    | `popover`    | `shadow-modal`  | A dialog, a sheet, a command palette                                                                    |

- **A surface is flat by default.** A shadow says that something floats.
  On a card, which does not, it says nothing, and a browser takes longer
  to render a blur than a border.
- **In dark mode, higher is lighter.** `popover` is lighter than `card`,
  and `card` than `background`, as if nearer the light. In light mode the
  two are one color, and the shadow tells them apart.
- **The border stays**, under every shadow. In forced colors mode the
  browser removes each shadow, and in dark mode a shadow is hard to see:
  the border is the edge that is always there.
- **A tooltip has neither**: it is filled with the page's text color,
  which no surface has.

## Shadows

| Class           | Falls | Blur  |
| --------------- | ----- | ----- |
| `shadow-raised` | 4 px  | 8 px  |
| `shadow-float`  | 12 px | 24 px |
| `shadow-modal`  | 24 px | 48 px |

- **One light, from above.** A shadow falls straight down, never to a
  side, and its blur is twice its fall: the higher something is, the
  further and softer its shadow.
- **Each has a second one**, 1 px down with a blur of 2 px, which draws
  the edge.
- **Two variables color them.** `--shadow-near` is the color at the edge
  and `--shadow-far` the color of the rest. In light mode they are
  `foreground` at 8% and 12%, so a shadow has the tint of its theme. In
  dark mode they are black at 30% and 40%: a fainter one is not seen on a
  dark page.
- **A shadow never animates** ([Motion](motion.md#what-may-change)), and
  no component blurs what is behind it.

The recipes' test refuses a shadow of Tailwind's own, such as
`shadow-lg`, in a component (`recipes.test.ts`), and the stylesheet's
test keeps the numbers above (`styles.test.ts`).
