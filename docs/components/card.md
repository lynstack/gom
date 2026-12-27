# Card

A card is a container that groups related content and separates it from
the page around it: a note in a list, a form, a group of settings. It
is not interactive.

<Import of="card">

```tsx
import { Card } from "@lynstack/gom-react/card";
```

</Import>

<Views>

<Guide>

<Example name="card/note">

```tsx
import { Button } from "@lynstack/gom-react/button";
import { Card } from "@lynstack/gom-react/card";
import type { ReactNode } from "react";

/** A card groups one item: here a note, with its heading, its text and its actions. */
function CardNote(): ReactNode {
  return (
    <Card className="grid w-full max-w-96 gap-3">
      <div className="grid gap-1">
        <h3 className="text-base font-semibold">Meeting notes</h3>
        <p className="text-sm text-muted-foreground">
          Edited 2 hours ago. Shared with 3 people.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="primary">
          Open
        </Button>
        <Button size="sm" variant="outline">
          Share
        </Button>
      </div>
    </Card>
  );
}

export { CardNote };
```

</Example>

## Usage

```tsx
import { Card } from "@lynstack/gom-react/card";

<Card className="grid gap-2">
  <h3 className="text-base font-semibold">Meeting notes</h3>
  <p className="text-sm text-muted-foreground">Edited 2 hours ago.</p>
</Card>;
```

- The content of a card is your own: a heading, text, controls. The
  card gives it a surface, a border and padding, and sets no layout:
  you lay out the content with `className`.
- A card is a `<div>` with no role. To make a list item, a form or a
  section look like a card, put the classes of `cardRecipe` on that
  element.
- A card has no hover, focus or click behavior.
- A card that the user types in takes `variant="field"`: it is the
  border of the text input it contains, and shows that input's focus
  ring.
- A card has no shadow: it is part of the page, not an overlay.

### When to use

- To separate items of the same kind, each in its own card: the notes
  of a list, the files of a folder.
- To group a form, or a set of related settings.
- As the frame of a text input that shares it with a toolbar or with
  actions (`variant="field"`).

### When not to use

- For a message the user must read, use a [Banner](banner.md), which
  has the icon and the color that convey its meaning.
- For a choice among several options, use a
  [RadioGroup](radio-group.md) with its card variant.
- For content above the page, use a [Popover](popover.md), a
  [Dialog](dialog.md) or a [Sheet](sheet.md).
- For a text input with a label, a description and an error, use a
  [TextField](text-field.md) or a [Textarea](textarea.md).

### Do and don't

<Rules>

<Do example="card/in-a-list">

**Do** separate items of the same kind, each in its own card: the notes
of a list, the files of a folder.

</Do>

<Dont example="card/for-a-message">

**Don't** put a message the user must read in a card. A
[Banner](banner.md) has the icon and the color that convey its meaning.

</Dont>

</Rules>

## Examples

### Padding

The `padding` prop sets the space between the border of the card and
its content.

| Padding | Space | Use it for                                                            |
| ------- | ----- | --------------------------------------------------------------------- |
| `md`    | 16 px | The default: a card on its own, a form, a group of settings           |
| `sm`    | 12 px | A card among many: an item of a list                                  |
| `none`  | None  | Content that reaches the border: a header bar with a divider, a table |

<Example name="card/padding">

```tsx
import { Card } from "@lynstack/gom-react/card";
import type { ReactNode } from "react";

/** Each padding: 16 px by default, 12 px for a card among many, and none for content that reaches the border. */
function CardPadding(): ReactNode {
  return (
    <div className="grid w-full max-w-96 gap-3 text-sm">
      <Card>16 px of room, when no padding is named.</Card>
      <Card padding="sm">12 px of room, for a card among many.</Card>
      <Card padding="none">No room: what it holds reaches its edge.</Card>
    </div>
  );
}

export { CardPadding };
```

</Example>

### In a list

A list item that looks like a card stays an item of its list: it takes
the classes of `cardRecipe`, which is exported from the same entry as
the component.

<Example name="card/in-a-list">

```tsx
import type { ReactNode } from "react";
import { cardRecipe } from "@lynstack/gom-react/card";

/** Items of the same kind, each styled as a card with `cardRecipe`, which stays an item of its list. */
function CardInAList(): ReactNode {
  return (
    <ul className="grid w-full max-w-96 gap-2 text-sm">
      <li className={cardRecipe({ padding: "sm" })}>
        <p className="font-medium">December report</p>
        <p className="text-muted-foreground">Edited yesterday</p>
      </li>
      <li className={cardRecipe({ padding: "sm" })}>
        <p className="font-medium">Meeting notes</p>
        <p className="text-muted-foreground">Edited 2 hours ago</p>
      </li>
      <li className={cardRecipe({ padding: "sm" })}>
        <p className="font-medium">Lease agreement</p>
        <p className="text-muted-foreground">Edited last week</p>
      </li>
    </ul>
  );
}

export { CardInAList };
```

</Example>

### With a header bar

With `padding="none"`, the content reaches the border of the card, and
each section sets its own padding. A header bar is separated from the
content below it by a divider in `border`.

<Example name="card/with-a-bar">

```tsx
import { Button } from "@lynstack/gom-react/button";
import { Card } from "@lynstack/gom-react/card";
import type { ReactNode } from "react";

/** A header bar above the card's content: the card has no padding, and each section sets its own. */
function CardWithABar(): ReactNode {
  return (
    <Card className="w-full max-w-96" padding="none">
      <div className="flex items-center justify-between gap-2 border-b border-border py-2 ps-4 pe-2">
        <h3 className="text-sm font-semibold">Meeting notes</h3>
        <Button size="xs" variant="ghost">
          Copy
        </Button>
      </div>
      <p className="p-4 text-sm">
        The team agreed to ship the new editor in January, after one more round
        of tests.
      </p>
    </Card>
  );
}

export { CardWithABar };
```

</Example>

### Around a text field

A text input that shares its frame with other elements, a toolbar above
it, its actions below it, the files attached to it, goes in a card with
`variant="field"`. The card is then the input's border, in `input` as
any field's, and the focus ring is rendered on the card while the text
input has focus. A control next to the input shows its own focus ring,
and leaves the card as it is.

The text input is your own `<textarea>`, or a `contenteditable`
element, with no border and no outline of its own, and with an
accessible name. For a field with a label, a description and an error,
use a [Textarea](textarea.md).

<Example name="card/around-a-field">

```tsx
import { Button } from "@lynstack/gom-react/button";
import { Card } from "@lynstack/gom-react/card";
import type { ReactNode } from "react";

/** A text input that shares its frame with its actions: the card is the input's border, and shows its focus ring. */
function CardAroundAField(): ReactNode {
  return (
    <Card className="grid w-full max-w-96 gap-2" padding="sm" variant="field">
      <textarea
        aria-label="New note"
        className="min-h-24 resize-none bg-transparent text-sm/6 outline-none placeholder:text-muted-foreground pointer-coarse:text-base/7"
        placeholder="Write or paste a note"
      />
      <div className="flex justify-end gap-2">
        <Button size="sm" variant="ghost">
          Attach a file
        </Button>
        <Button size="sm" variant="primary">
          Save
        </Button>
      </div>
    </Card>
  );
}

export { CardAroundAField };
```

</Example>

## Props

<Props of="CardProps">

| Prop        | Type                     | Default   | Description                                                                                                                           |
| ----------- | ------------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `ReactNode`              | Required  | The content of the card: your own headings, text and controls.                                                                        |
| `variant`   | `"plain" \| "field"`     | `"plain"` | What the card is: `plain`, a surface, or `field`, the border of the text input it contains, which shows the focus ring of that input. |
| `padding`   | `"none" \| "sm" \| "md"` | `"md"`    | The padding around its content: 16 px for `md`, 12 px for `sm`, and none for `none`.                                                  |
| `className` | `string`                 | —         | Classes for what the card does not set: its width, a margin, a position in a row or a grid, and the layout of its content.            |

</Props>

A card also accepts every prop of a `<div>`: `ref`, `id`, `data-*`
attributes such as `data-testid`, `aria-*` and `role`.

`cardRecipe` takes `variant`, `padding` and `className` and returns the
classes of a card, to style another element as one: an `<li>`, a
`<form>`, a `<section>`.

## Keyboard interactions

| Key            | Action                                                                               |
| -------------- | ------------------------------------------------------------------------------------ |
| <kbd>Tab</kbd> | Skips the card, which is not focusable, and moves focus to each control it contains. |

A card with `variant="field"` shows the focus ring while the text input
it contains has focus.

## Accessibility

A card is a plain container, so its accessibility (a11y) comes from its
content.

- **Role and name.** A card is a `<div>` with no role and no accessible
  name: a screen reader reads its content, where it stands in the page.
- **Landmarks.** For a card that the user should be able to jump to,
  put the classes of `cardRecipe` on a `<section>` and name it by its
  heading with `aria-labelledby`.
- **Structure.** The border is not the only thing that separates a
  card: its content has a heading or is an item of a list, which a
  screen reader announces.
- **Forced colors.** The border is a real one, so forced-colors mode
  renders it.
- **Field variant.** The text input in a card with `variant="field"`
  needs an accessible name, from a `<label>` or `aria-label`: the card
  gives it none. Its focus is shown on the card, which is why the input
  itself can omit its outline.
- **Pattern.** No pattern of the
  [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/)
  applies to a static container.
- **Testing.** Tested in Chromium, WebKit and Firefox with Playwright and axe: a card has
  no role and receives no focus, the field variant shows the focus ring
  for a `<textarea>` and for a `contenteditable` element, forced-colors
  mode renders the border, and every state passes axe in both themes
  and both color schemes. Not tested with a screen reader.

[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **Not clickable.** A card is not a control, and a whole card that
  links elsewhere is not supported.
- **No header, title or footer parts.** A card sets no layout: its
  content lays itself out.
- **The field variant is a border only.** The text input, its
  accessible name and its error are yours. An invalid or a disabled
  state is not rendered: say what is wrong next to the card, with a
  [Banner](banner.md).
- **The field variant reads a `<textarea>` or a `contenteditable`
  element.** A single-line `<input>` does not show the ring on the
  card: a [TextField](text-field.md) has its own border.
- **No drop target.** The border does not change when a file is dragged
  over the card.
- **No shadow or elevation.** For an overlay, use a
  [Popover](popover.md) or a [Dialog](dialog.md).

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component: its
structure, and every value it is rendered with.

### Form

[Props](../architecture.md#props-or-parts): a card is one element, so
an app passes its padding, and its content as `children`. The recipe is
`@lynstack/gom-core/card`, and the component
`@lynstack/gom-react/card`.

### Parts

One element, a `<div>`. Its content is the app's own.

### Colors

| Variant | Fill   | Text              | Border           |
| ------- | ------ | ----------------- | ---------------- |
| `plain` | `card` | `card-foreground` | 1 px in `border` |
| `field` | `card` | `card-foreground` | 1 px in `input`  |

- `card` is one of the three surfaces that the themes measure every
  text, tint and ring on, so content on a card has its contrast
  already.
- The border of `plain` separates a card, with the fill: in dark mode
  of both themes `card` is lighter than the page. It marks no control,
  and is held to no contrast.
- The border of `field` is
  [the border of a control](../foundations/color.md), as a text field's
  is: `input`, at 3:1 at least against the surface.

### Size

| What    | Value                                        |
| ------- | -------------------------------------------- |
| Corner  | 16 px                                        |
| Border  | 1 px                                         |
| Padding | 16 px in `md`, 12 px in `sm`, none in `none` |
| Width   | Its container's, as a `<div>` has it         |
| Height  | Its content's                                |

- The corner is [a card's](../foundations/size-and-shape.md#shape), in
  every padding.
- A card sets no text size: its content has its own.
- A word longer than a line breaks, and a card in a row or a grid may
  be narrower than its longest word, so nothing scrolls horizontally at
  320 px.
- A card does not clip: no Vietnamese diacritic (stacked tone mark) is
  clipped, and the focus ring of a control at its border is whole. An
  app that clips an image to the corner adds `overflow-hidden`, and
  then keeps focusable elements at least 4 px from the border.
- An app positions a card with `className`, which
  [adds only layout](../conventions.md#classes).

### States

A `plain` card has one state, at rest. It is not a control, so hovered,
focused, pressed, selected, loading (`busy`), disabled and invalid do
not apply, nothing animates, and touch screens (`pointer: coarse`)
change nothing.

A card with `variant="field"` has one more:

| State                                | What the user sees                             |
| ------------------------------------ | ---------------------------------------------- |
| The text input it contains has focus | The ring, 2 px in `ring`, on the card's border |
| Another control in it has focus      | The card at rest, and that control's own ring  |

- The ring sits on the border, as
  [on a text field](../foundations/states.md#focus), and follows the
  card's corner.
- The text input is a `<textarea>`, or a `contenteditable` element. A
  browser matches `:focus-visible` on these for the pointer too, so the
  ring is there whenever the user can type. A single-line `<input>` is
  not read: a [TextField](text-field.md) has its own border.
- An invalid field, and a disabled one, are not rendered: the app says
  what is wrong next to the card, with a [Banner](banner.md).

### Text

None: the content of a card is the app's.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in both themes and both color schemes. The examples of this
page are in English, and every other case is in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `card/note`, `card/padding`,
  `card/in-a-list`, `card/with-a-bar`, `card/around-a-field`, and
  `card/for-a-message`, which shows what not to do;
- one for each padding: `card/md`, `card/sm`, `card/none`;
- `card/stacked-accents`, with no padding and the Vietnamese diacritics
  (stacked tone marks) Ấ, Ễ, ỗ and ự on its first line;
- `card/long-word`, in a grid 320 px wide, with a word longer than a
  line;
- `card/with-a-control`, with `sm`, where a button receives focus 12 px
  from the border;
- `card/field`, a text area above its actions, and
  `card/field-with-a-bar`, with no padding, a header bar above a text
  area.

The contract test (`apps/site/browser/card.test.ts`) asserts each color
and measure, that a card has no role and receives no focus, that
nothing is clipped and the ring of a control in it is whole, that a
card with `variant="field"` shows the ring while its text input has
focus and not while a button in it has, that a long word breaks and
nothing is wider than 320 px, and that forced-colors mode renders the
border.

</Spec>

</Views>
