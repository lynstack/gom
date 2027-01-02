# Kbd

A Kbd shows one key of the keyboard, in a text or a tooltip that tells
the user what to press. `KbdGroup` holds the keys of one shortcut.

<Import of="kbd">

```tsx
import { Kbd, KbdGroup } from "@lynstack/gom-react/kbd";
```

</Import>

<Views>

<Guide>

<Example name="kbd/keys">

```tsx
import { Kbd, KbdGroup } from "@lynstack/gom-react/kbd";
import type { ReactNode } from "react";

/** A key alone, and the keys of two shortcuts: a Kbd for each key. */
function KbdKeys(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Kbd>Esc</Kbd>
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>B</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </div>
  );
}

export { KbdKeys };
```

</Example>

## Usage

```tsx
import { Kbd, KbdGroup } from "@lynstack/gom-react/kbd";

<KbdGroup>
  <Kbd>Ctrl</Kbd>
  <Kbd>K</Kbd>
</KbdGroup>;
```

- Write one Kbd for each key, with the name printed on the keyboard:
  "Ctrl", "Shift", "Esc", "⌘".
- Put the keys that are pressed together in a KbdGroup, without a "+"
  between them. The group never breaks over two lines.
- Kbd only shows a key. Your app listens for the shortcut, and picks the
  keys of the user's machine: "⌘" on a Mac, "Ctrl" elsewhere.
- On an [IconButton](icon-button.md) or a
  [ToggleButton](toggle-button.md), pass `shortcut={["Ctrl", "B"]}`:
  their tooltip renders the keys for you.

### When to use

- For a shortcut in a tooltip, in help or in a hint next to a field.

### When not to use

- For code, a command or a file name, use your own `<code>`.
- For a status or a count, use a [Badge](badge.md).

### Do and don't

<Rules>

<Do example="kbd/in-a-sentence">

**Do** write each key as a Kbd of its own.

</Do>

<Dont example="kbd/one-key">

**Don't** write a whole shortcut in one Kbd. It reads as one key, which
no keyboard has.

</Dont>

</Rules>

## Examples

### In a tooltip

Inside a [Tooltip](tooltip.md), a key takes the tooltip's colors. Expose
the shortcut with `aria-keyshortcuts` on the control as well.

<Example name="kbd/in-a-tooltip">

```tsx
import { Kbd, KbdGroup } from "@lynstack/gom-react/kbd";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Tooltip } from "@lynstack/gom-react/tooltip";

/** A button whose tooltip names its shortcut: the keys take the tooltip's colors. */
function KbdInATooltip(): ReactNode {
  const words = (
    <span className="inline-flex items-center gap-2">
      Send now
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>Enter</Kbd>
      </KbdGroup>
    </span>
  );
  return (
    <Tooltip content={words}>
      <Button aria-keyshortcuts="Control+Enter" variant="primary">
        Send
      </Button>
    </Tooltip>
  );
}

export { KbdInATooltip };
```

</Example>

## Props

<Props of="KbdProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `ReactNode`                   | Required | The name of one key, as it is printed on the keyboard: "Ctrl", "⌘", "K". For keys pressed together, put a Kbd for each in a KbdGroup.                                                                     |
| `className` | `string`                      | —        | Classes for layout only: a margin, or a position in a row or a grid.                                                                                                                                      |
| `id`        | `string`                      | —        | The `id` of the `<kbd>`. When omitted, it has none.                                                                                                                                                       |
| `ref`       | `Ref<HTMLElement>`            | —        | A ref to the `<kbd>`.                                                                                                                                                                                     |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

### KbdGroup

<Props of="KbdGroupProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `ReactNode`                   | Required | A Kbd for each key of the shortcut, in the order they are read.                                                                                                                                           |
| `className` | `string`                      | —        | Classes for layout only: a margin, or a position in a row or a grid.                                                                                                                                      |
| `id`        | `string`                      | —        | The `id` of the `<span>`. When omitted, it has none.                                                                                                                                                      |
| `ref`       | `Ref<HTMLSpanElement>`        | —        | A ref to the `<span>`.                                                                                                                                                                                    |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

`kbdRecipe` and `kbdGroupRecipe` take `className` and return the classes
of a key and of a group.

## Keyboard interactions

| Key            | Action                              |
| -------------- | ----------------------------------- |
| <kbd>Tab</kbd> | Skips the key. It is not focusable. |

## Accessibility

Accessibility (a11y) of the key:

- **Role and name.** A key is a `<kbd>`, and a group a `<span>`. Neither
  has a role or a name of its own: a screen reader reads the text of
  each key where it stands.
- **Symbols.** How "⌘" is read is up to the screen reader. Put
  `aria-keyshortcuts="Meta+B"` on the control that the shortcut
  operates, which names the keys in words.
- **Forced colors.** A key has a border, transparent in a tooltip, so
  forced-colors mode renders its edge.
- **Pattern.** No pattern of the
  [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/)
  applies to static text.
- **Testing.** Tested in Chromium, WebKit and Firefox with Playwright
  and axe: every case passes axe in every theme and both color schemes.
  Not tested with a screen reader.

[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **One size.** A key is 20 px tall, and 18 px in a tooltip. There is no
  `size` prop.
- **No platform detection.** Kbd shows the text you pass. It does not
  turn "Ctrl" into "⌘" on a Mac.

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component: its
structure, and every value it is rendered with.

### Form

[Props](../architecture.md#props-or-parts): a key is one element, and a
group is another that holds your keys. The recipes are `kbdRecipe` and
`kbdGroupRecipe` of `@lynstack/gom-core/kbd`.

### Colors

| Where        | Fill                | Border      | Text         |
| ------------ | ------------------- | ----------- | ------------ |
| On a surface | `card`              | `border`    | `foreground` |
| In a tooltip | `background` at 20% | Transparent | `background` |

- The border is 1 px, and 2 px under the key, so that it stands up from
  the page: a fill of `muted` alone is hard to see on a light one. In a
  tooltip a tint is easy to see, so the key is flat there: its border is
  1 px on every side, and transparent.
- The themes measure both pairs for contrast. The tint is measured over
  `foreground`, which is a tooltip's fill.
- A key finds the tooltip by its role, `[role=tooltip]`, so a tooltip of
  your own gets the same colors when it has that role.

### Size

| What             | Value                                                        |
| ---------------- | ------------------------------------------------------------ |
| Height           | 20 px, and 18 px in a tooltip, which is a line of its text   |
| Width            | The text's, and at least the height: a letter is in a square |
| Corner           | 8 px, `rounded-sm`                                           |
| Text             | 12 px, at weight 500, on one line                            |
| Padding          | 4 px at each side, in the border                             |
| Between two keys | 4 px                                                         |

- A tooltip with a key is as tall as one without.
- A key stands on the baseline of its line. A line of 24 px keeps its
  height with a key on it. One of 20 px grows by 1 px: in a paragraph,
  use a line height of 24 px or more, such as `text-sm/6`.

### States

A key has one state, at rest. It is not a control, so hovered, focused,
pressed, selected, loading (`busy`), disabled and invalid do not apply,
nothing animates, and touch screens (`pointer: coarse`) change nothing.

### Text

The key's name is its content. The component ships no built-in text and
translates none.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes:

- the examples of this page: `kbd/keys`, `kbd/in-a-sentence`,
  `kbd/in-a-tooltip`, and `kbd/one-key`, which shows what not to do;
- `kbd/letter`, one letter, in a square;
- `kbd/stacked-accents`, with the Vietnamese diacritics (stacked tone
  marks) Ễ, Ỗ and Ự.

The contract test (`apps/site/browser/kbd.test.ts`) asserts the colors
on a surface and in a tooltip, the sizes, that a text line of 24 px and a
tooltip keep their height, that forced-colors mode renders the border, and that
the site draws the `<kbd>` of a page as this component.

</Spec>

</Views>
