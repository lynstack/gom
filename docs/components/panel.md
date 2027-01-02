# Panel

A panel holds your own content behind a button, on every screen: a
[Popover](popover.md) next to the button on a wide viewport, and a
[Sheet](sheet.md) at the bottom of a narrow one.

<Import of="panel">

```tsx
import { Panel } from "@lynstack/gom-react/panel";
```

</Import>

<Views>

<Guide>

<Example name="panel/reading">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { Panel } from "@lynstack/gom-react/panel";
import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** A few settings that apply immediately: next to their button on a wide screen, and in a sheet on a phone. */
function PanelReading(): ReactNode {
  const [follows, setFollows] = useState(true);
  const [highlights, setHighlights] = useState(false);
  return (
    <Panel
      closeLabel="Close"
      description="They apply from the next sentence."
      title="Reading"
      trigger={<Button variant="outline">Reading</Button>}
    >
      <Switch
        checked={follows}
        label="Scroll with the voice"
        onCheckedChange={setFollows}
      />
      <Switch
        checked={highlights}
        label="Highlight the sentence"
        onCheckedChange={setHighlights}
      />
    </Panel>
  );
}

export { PanelReading };
```

</Example>

## Usage

```tsx
import { Button } from "@lynstack/gom-react/button";
import { Panel } from "@lynstack/gom-react/panel";

export function CharacterCount() {
  return (
    <Panel
      closeLabel="Close"
      title="How characters count"
      trigger={<Button>About the limit</Button>}
    >
      <p>Every letter, digit and space counts as one character.</p>
    </Panel>
  );
}
```

- **Under 640 px** the panel is a sheet, and from 640 px on a popover. It
  is the width of the viewport that counts, not the kind of device.
- **The kind is chosen as the panel opens**, and kept until it closes.
  When the user turns the phone meanwhile, nothing is rendered anew, and
  what they typed stays.
- `title` and `closeLabel` are required. The sheet has a close button,
  which `closeLabel` names, and the popover has none.
- `align`, `side` and `size` are those of a [Popover](popover.md#usage).
  They change nothing in a sheet.
- The panel opens from its `trigger` and closes itself. To close it from
  your code, pass `open` with `onOpenChange`, as in
  [One field](#one-field).
- A panel that is `open` from the start is not in the server-rendered
  HTML: a server does not know how wide the viewport is. It appears once
  the page is hydrated.
- Panel ships no built-in text: every visible or announced string is a
  prop, so localization (i18n) stays in your app.

### When to use

- For a few settings, a field or a note behind a button, in an app that is
  used on phones too.

### When not to use

- For a list of actions, use a [Menu](menu.md).
- For a question that must be answered, use a [Dialog](dialog.md).
- In an app that is never used on a phone, use a [Popover](popover.md): a
  panel loads the sheet too.
- For actions that stay at the bottom while the content scrolls, render a
  [Sheet](sheet.md) with a `SheetFooter`.

### Do and don't

<Rules>

<Do example="panel/reading">

**Do** use a panel for a few settings that apply immediately.

</Do>

<Dont example="panel/actions">

**Don't** put a list of actions in a panel. Use a [Menu](menu.md), which
the arrow keys go through, and which closes after one.

</Dont>

</Rules>

## Examples

### One field

The panel is controlled, so your app closes it once the work is done.

<Example name="panel/with-field">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { Panel } from "@lynstack/gom-react/panel";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** One field and its button. The panel is controlled, so that your app closes it once the invitation is sent. */
function PanelWithField(): ReactNode {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  return (
    <Panel
      align="end"
      closeLabel="Close"
      onOpenChange={setOpen}
      open={open}
      title="Share the voice"
      trigger={<Button variant="outline">Share</Button>}
    >
      <TextField label="Their email" onValueChange={setEmail} value={email} />
      <Button
        className="self-end"
        onClick={() => {
          setOpen(false);
        }}
        variant="primary"
      >
        Send the invitation
      </Button>
    </Panel>
  );
}

export { PanelWithField };
```

</Example>

## Props

`open` is passed together with `onOpenChange`, or not at all.

<Props of="PanelProps">

| Prop              | Type                             | Default    | Description                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------------- | -------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `trigger`         | `Readonly<ReactElement>`         | Required   | The button that opens the panel: a `Button`, or an `IconButton` for a button that shows only an icon. The panel sets `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls` on it. Do not give it an `id`: the panel sets its own. Pass one element, or a component that spreads the props it receives on its button: the panel warns in development when it cannot find its trigger. |
| `title`           | `ReactNode`                      | Required   | The title of the panel, rendered at its top as an `<h2>`. It is the panel's accessible name.                                                                                                                                                                                                                                                                                                 |
| `description`     | `ReactNode`                      | —          | What the user must know before they act, rendered under the title. It is the panel's accessible description.                                                                                                                                                                                                                                                                                 |
| `closeLabel`      | `string`                         | Required   | The accessible name of the close button, which the sheet has and the popover has not.                                                                                                                                                                                                                                                                                                        |
| `align`           | `"end" \| "start"`               | `"start"`  | The edge of the trigger that the popover aligns with. In left-to-right text, `start` is the left edge and `end` the right edge. It changes nothing in a sheet.                                                                                                                                                                                                                               |
| `side`            | `"bottom" \| "top"`              | `"bottom"` | The side of the trigger that the popover opens on. When that side has no room, the popover opens on the other side. It changes nothing in a sheet.                                                                                                                                                                                                                                           |
| `size`            | `"sm" \| "md" \| "lg" \| "fit"`  | `"md"`     | The width of the popover: 224 px for `sm`, 288 px for `md`, 384 px for `lg`, and as wide as your content, 384 px at most, for `fit`. It changes nothing in a sheet, which is as wide as the viewport.                                                                                                                                                                                        |
| `open`            | `boolean`                        | —          | Whether the panel is open, for a controlled panel that your app closes itself. Pass it together with `onOpenChange`, never alone. When omitted, the panel is uncontrolled: it opens from its trigger and closes itself.                                                                                                                                                                      |
| `onOpenChange`    | `(open: boolean) => void`        | —          | Called with `true` when the user opens the panel from its trigger, and with `false` when they close it, in any way that a popover or a sheet is closed. When the panel is controlled, set `open` from it.                                                                                                                                                                                    |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | —          | Called with the `keydown` event of Escape before the panel closes on it, for a control inside that Escape cancels. Call its `preventDefault()` to keep the panel open.                                                                                                                                                                                                                       |
| `initialFocus`    | `() => HTMLElement \| null`      | —          | Returns the element that receives focus when the panel opens. When it is omitted or returns `null`, the first focusable element receives focus in a popover, and the sheet itself in a sheet, so that no keyboard covers it on a phone.                                                                                                                                                      |
| `children`        | `ReactNode`                      | Required   | The content of the panel: your own, each thing 12 px under the one before.                                                                                                                                                                                                                                                                                                                   |
| `className`       | `string`                         | —          | Classes for layout only, on the box of the popover or on the sheet, such as a minimum height.                                                                                                                                                                                                                                                                                                |
| `id`              | `string`                         | —          | The `id` of the box of the popover, or of the sheet. When omitted, the panel generates one.                                                                                                                                                                                                                                                                                                  |
| `ref`             | `Ref<HTMLDivElement>`            | —          | A ref to the box of the popover, or to the sheet, a `<div>`. It is `null` while the panel is closed.                                                                                                                                                                                                                                                                                         |
| `data-*`          | `boolean \| number \| string`    | —          | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                                                                                                                                                    |

</Props>

## Keyboard interactions

As a popover, it has the keys of a
[Popover](popover.md#keyboard-interactions). As a sheet, it has those of a
[Dialog](dialog.md#keyboard-interactions).

On the trigger:

| Key                                | Action                                                                        |
| ---------------------------------- | ----------------------------------------------------------------------------- |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Opens the panel and moves focus into it. When the popover is open, closes it. |

In the panel:

| Key               | Action                                                                                                |
| ----------------- | ----------------------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>    | Moves focus to the next focusable element. A sheet keeps focus in it, and a popover lets it leave.    |
| <kbd>Escape</kbd> | Closes the panel and returns focus to the trigger, unless `onEscapeKeyDown` calls `preventDefault()`. |

## Accessibility

Accessibility (a11y) of the panel is that of what it is:

- **Role and name.** Either kind has `role="dialog"`. Its accessible name
  is `title`, an `<h2>`, and its accessible description `description`.
- **Modal or not.** A sheet is modal: the page behind it is hidden from
  screen readers and cannot be clicked. A popover leaves the page usable.
- **Trigger.** It has `aria-haspopup="dialog"` and `aria-expanded`, and is
  one element, whichever kind opens.
- **Focus management.** In a popover the first focusable element receives
  focus, and in a sheet the sheet itself, so that a phone does not open
  its keyboard before the user asks for it. `initialFocus` names another.
  Focus returns to the trigger when the panel closes.

Automated tests cover the kind at each width, that it is kept while the
viewport changes, the name and the description, where focus goes, a panel
that is open from the start, and axe on both kinds. Not tested with a
screen reader, nor on a phone.

### Limitations

- **One breakpoint.** It is 640 px, and no prop changes it.
- **The title is always shown**, and the padding of a popover cannot be
  removed: use a [Popover](popover.md) for that.
- **No footer.** The sheet has no actions that stay in place.
- The limitations of a [Popover](popover.md#limitations) and of a
  [Sheet](sheet.md#limitations), but that they are not responsive.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component.

### Form

[Props](../architecture.md#props-or-parts). It has no recipe of its own:
the popover wears `popoverRecipe`, the sheet `sheetRecipe`, and each value
is theirs ([Popover](popover.md#spec), [Sheet](sheet.md#spec)). In the
sheet too, each thing is 12 px under the one before.

It is a component and not a prop of Popover, because it loads both: an app
that needs only a popover does not load the sheet, about 13 KB gzipped.

The popover renders the trigger for both kinds, so the button is never
rendered anew, and the sheet returns focus to it.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `panel/reading`, `panel/with-field`, and
  `panel/actions`, what not to do;
- `panel/open-at-first`, open from the start, with Vietnamese diacritics
  (stacked tone marks), a long title and a word with no space;
- `panel/tall`, more than the viewport holds, which scrolls.

</Spec>

</Views>
