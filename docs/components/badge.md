# Badge

A badge is a short label for the status, the category or the count of
the item next to it. It is not interactive: it labels, and triggers
nothing.

<Import of="badge">

```tsx
import { Badge } from "@lynstack/gom-react/badge";
```

</Import>

<Views>

<Guide>

<Example name="badge/variants">

```tsx
import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";

/** Each variant, which sets the meaning of the badge. */
function BadgeVariants(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="neutral">Draft</Badge>
      <Badge variant="primary">View only</Badge>
      <Badge variant="success">Saved</Badge>
      <Badge variant="warning">Expires soon</Badge>
      <Badge variant="destructive">Deleted</Badge>
    </div>
  );
}

export { BadgeVariants };
```

</Example>

## Usage

```tsx
import { Badge } from "@lynstack/gom-react/badge";

<Badge variant="success">Saved</Badge>;
```

- The label is the badge's `children`. Badge ships no built-in text and
  never changes yours: when a count passes a limit, you write "99+".
- The default variant is `neutral`, so a color is always an explicit
  choice.
- A badge has no hover, focus or click behavior.
- A badge that appears or changes is not announced to screen readers.
  When the status change matters,
  [announce it](../foundations/states.md#announcing-a-change) from your
  app.

### When to use

- To label an item with its status, its category or a count: "Draft"
  next to a file name, "3" next to the title of a tab, "New" next to a
  heading.

### When not to use

- For a status that the user can click to open something, use a
  [Button](button.md#variants).
- For a sentence, or for a message the user must read before they
  continue, use a [Banner](banner.md). A badge is a word or two.
- For something the user removes or selects, such as a filter or an
  attached file: a badge cannot be removed. For several options that the
  user picks, a [MultiCombobox](combobox.md) shows each as a chip.

### Do and don't

<Rules>

<Do example="badge/beside-a-name">

**Do** label the item next to the badge with one short fact: a status,
a count, a category.

</Do>

<Dont example="badge/sentence">

**Don't** write a sentence in a badge. A badge is read at a glance.

</Dont>

</Rules>

## Examples

### Variants

The `variant` prop sets the meaning of the badge. The example
at the top of this page shows each.

| Variant       | Use it for                                                   |
| ------------- | ------------------------------------------------------------ |
| `neutral`     | A fact that is neither good nor bad: a category, a count     |
| `primary`     | What your app highlights in its own color: a mode, new items |
| `success`     | Something that succeeded, or runs as it should               |
| `warning`     | Something to notice that is not a failure                    |
| `destructive` | Something that failed, or was deleted                        |

### Outlined

With `outlined` a badge shows its edge, in the color of its text. Use it
for a status that must be seen at a glance among other text, or that
sits on a fill of its own color, such as a warning in a warning banner.

<Example name="badge/outlined">

```tsx
import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";

/** Each variant with its edge shown, for a status among other text or on a fill of its own color. */
function BadgeOutlined(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge outlined variant="neutral">
        Draft
      </Badge>
      <Badge outlined variant="primary">
        View only
      </Badge>
      <Badge outlined variant="success">
        Saved
      </Badge>
      <Badge outlined variant="warning">
        Expires soon
      </Badge>
      <Badge outlined variant="destructive">
        Deleted
      </Badge>
    </div>
  );
}

export { BadgeOutlined };
```

</Example>

### Next to the item it labels

A badge is a word or two next to the item it describes: a file name, a
heading, a row of a list. It is as wide as its label. Position it with
`className`, or with the layout of the row around it.

<Example name="badge/beside-a-name">

```tsx
import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";

/** A badge labels the item next to it: here, the status of each file in a list. */
function BadgeBesideAName(): ReactNode {
  return (
    <ul className="grid w-full max-w-80 gap-3 text-sm">
      <li className="flex items-center justify-between gap-3">
        December report
        <Badge variant="success">Saved</Badge>
      </li>
      <li className="flex items-center justify-between gap-3">
        Meeting notes
        <Badge>Draft</Badge>
      </li>
      <li className="flex items-center justify-between gap-3">
        Lease agreement
        <Badge variant="warning">Expires soon</Badge>
      </li>
    </ul>
  );
}

export { BadgeBesideAName };
```

</Example>

### With an icon

Put your own icon before the label and hide it from screen readers with
`aria-hidden="true"`: the label carries the meaning.

<Example name="badge/with-icon">

```tsx
import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";

/** Your own icon, 14 px, before the label. It is hidden from screen readers: the label carries the meaning. */
function BadgeWithIcon(): ReactNode {
  return (
    <Badge variant="success">
      <svg
        aria-hidden="true"
        className="size-3.5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 14 14"
      >
        <path d="m3 7.5 2.5 2.5L11 4.5" />
      </svg>
      Synced
    </Badge>
  );
}

export { BadgeWithIcon };
```

</Example>

### A count

A count alone ("3") tells a screen reader user nothing when they cannot
see what it counts. Add visually hidden text inside the badge, or hide
a count that the control around it already announces. The digits are
tabular (`tabular-nums`), so a count keeps its width when it changes.

<Example name="badge/count">

```tsx
import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";

/** A count with visually hidden text, which tells a screen reader what it counts. */
function BadgeCount(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge>
        3<span className="sr-only"> notes</span>
      </Badge>
      <Badge variant="primary">
        12<span className="sr-only"> new messages</span>
      </Badge>
      <Badge variant="destructive">
        99+<span className="sr-only"> errors</span>
      </Badge>
    </div>
  );
}

export { BadgeCount };
```

</Example>

### On another element

To style another element as a badge, such as a list item, put the
classes of `badgeRecipe` on it. The recipe is exported from the same
entry as the component.

<Example name="badge/as-list-item">

```tsx
import type { ReactNode } from "react";
import { badgeRecipe } from "@lynstack/gom-react/badge";

/** A list item styled as a badge: it takes the classes of `badgeRecipe`, and stays an item of its list. */
function BadgeAsListItem(): ReactNode {
  return (
    <ul className="flex flex-wrap items-center gap-2">
      <li className={badgeRecipe({ variant: "neutral" })}>Audio</li>
      <li className={badgeRecipe({ variant: "neutral" })}>Vietnamese</li>
      <li className={badgeRecipe({ variant: "primary" })}>New</li>
    </ul>
  );
}

export { BadgeAsListItem };
```

</Example>

## Props

<Props of="BadgeProps">

| Prop        | Type                                                                | Default     | Description                                                                                                                                                                                                                                           |
| ----------- | ------------------------------------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `ReactNode`                                                         | Required    | The label, with your own icon before it if you have one. A count alone tells a screen reader user nothing about what it counts: add visually hidden text inside the badge, or hide the badge where the control around it already announces the count. |
| `variant`   | `"neutral" \| "primary" \| "success" \| "warning" \| "destructive"` | `"neutral"` | The meaning of the badge, shown by its color.                                                                                                                                                                                                         |
| `outlined`  | `boolean`                                                           | `false`     | Shows the edge of the badge, in the color of its variant, for a status that must be seen among other text.                                                                                                                                            |
| `className` | `string`                                                            | —           | Classes for layout only: a margin, or a position in a row or a grid.                                                                                                                                                                                  |

</Props>

A badge also accepts every prop of a `<span>`: `ref`, `id`, `data-*`
attributes such as `data-testid`, `aria-*` and `role`.

`badgeRecipe` takes `variant`, `outlined` and `className` and returns
the classes of a badge.

## Keyboard interactions

| Key            | Action                                |
| -------------- | ------------------------------------- |
| <kbd>Tab</kbd> | Skips the badge. It is not focusable. |

## Accessibility

A badge is static text, so its accessibility (a11y) depends on its
label.

- **Role and name.** A badge is a `<span>` with no role. A screen
  reader reads its label where the badge stands in the page.
- **Counts.** A count alone ("3") has no meaning out of context. Add
  visually hidden text inside the badge, or hide a count that the
  control around it already announces.
- **Icons.** Hide an icon from screen readers: the label carries the
  meaning.
- **Color.** Color is never the only signal: a badge always has a
  label.
- **Announcements.** A badge has no live region. A badge that appears
  or changes is not announced:
  [announce the change](../foundations/states.md#announcing-a-change)
  from your app.
- **Forced colors.** Every variant keeps a 1 px border, transparent on
  the filled ones, so forced-colors mode renders each badge as a pill.
- **Pattern.** No pattern of the
  [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/)
  applies to a static label.
- **Testing.** Tested in Chromium, WebKit and Firefox with Playwright and axe: every state
  passes axe in every theme and both color schemes, <kbd>Tab</kbd>
  skips the badge, and forced-colors mode renders its border. Not
  tested with a screen reader.

[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **One size.** A badge is 24 px tall. There is no `size` prop.
- **No chip.** A badge cannot be removed, selected or clicked. For a
  state that opens its details, use a [Button](button.md#variants) with
  `variant="success"` or `variant="warning"`.
- **No truncation.** A label too long for its line wraps and the badge
  grows. It is never cut short, because a word lost from a status
  changes its meaning.
- **No count logic.** The badge renders what you pass: you format a
  count and its limit.

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component: its
structure, and every value it is rendered with.

### Form

[Props](../architecture.md#props-or-parts): a badge is one element, so
your app passes its variant and its label, and composes nothing. The
recipe is `@lynstack/gom-core/badge`, and the component
`@lynstack/gom-react/badge`.

### Parts

One element, a `<span>`. Its content is the label, optionally with an
icon before it. The icon is the app's own and is hidden from screen
readers: the label carries the meaning.

### Colors

The default is `neutral`, so that a color is an explicit choice.

| Variant       | Fill                            | Label and icon       |
| ------------- | ------------------------------- | -------------------- |
| `neutral`     | None, with a border in `border` | `foreground`         |
| `primary`     | `primary` at 10%                | `primary`            |
| `success`     | `success`                       | `success-foreground` |
| `warning`     | `warning`                       | `warning-foreground` |
| `destructive` | `destructive` at 10%            | `destructive`        |

- Each pair is one that the themes already measure for contrast. The
  two tints are measured over the page, a card and a popover, which are
  the surfaces a badge is rendered on.
- `neutral` has a border and no fill, and the other four have a fill
  and no visible border, so that `neutral` differs from them by shape
  and not by a shade. Their border is present and transparent, so that
  forced-colors mode renders every badge as a pill.
- With `outlined` the border is visible: in the color of the label, or
  in `input`, a control's border, on `neutral`. Each has at least 3:1
  against the page. The fill and the label do not change, nor does the
  size.
- Color is not the only signal: a badge always has a label.

### Size

One size, with no `size` prop.

| What                           | Value                                                        |
| ------------------------------ | ------------------------------------------------------------ |
| Height                         | 24 px on one line, the minimum                               |
| Corner                         | A pill                                                       |
| Text                           | 12 px on an 18 px line, at weight 500                        |
| Numbers                        | Tabular: every digit has the same width                      |
| Padding                        | 8 px at each side and 2 px above and below, in a 1 px border |
| Icon                           | 14 px, before the label                                      |
| Between the icon and the label | 4 px                                                         |

- The width is the content's. A badge too long for its line wraps and
  grows, as a button does: it is never cut short.
- Measured in Be Vietnam Pro, the ink of "ẤỄỖỰ ấễỗự gjpqy" is 16.6 px
  tall at 12 px, so two wrapped lines never touch.
- An app positions a badge with `className`, which
  [adds only layout](../conventions.md#classes).

### States

A badge has one state, at rest. It is not a control, so hovered,
focused, pressed, selected, loading (`busy`), disabled and invalid do
not apply, nothing animates, and touch screens (`pointer: coarse`)
change nothing. A status that is loading or failed is another badge,
with another label.

### Text

The label is the badge's content. The component ships no built-in text
and changes none: a count over a limit is the app's to write ("99+").

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page are in English, and every other case is in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `badge/variants`, `badge/outlined`,
  `badge/beside-a-name`, `badge/with-icon`, `badge/count`, with one, two
  and three characters, `badge/as-list-item`, and `badge/sentence`,
  which shows what not to do;
- one for each variant: `badge/neutral`, `badge/primary`,
  `badge/success`, `badge/warning` and `badge/destructive`;
- `badge/stacked-accents`, with the Vietnamese diacritics (stacked tone
  marks) Ấ, Ễ, ỗ and ự;
- `badge/long-label`, in a narrow column, where the label wraps.

The contract test (`apps/site/browser/badge.test.ts`) asserts each
color and measure, that <kbd>Tab</kbd> skips a badge and hovering
changes nothing, that forced-colors mode renders the border of every
variant, that no diacritic is clipped, and that a long label wraps
inside its column.

</Spec>

</Views>
