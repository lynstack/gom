# Tooltip

A tooltip is a line or two of text that describes a control, shown next
to it on hover and on keyboard focus. It adds to what the control
already says, and holds nothing the user must read to use the page: it
never opens on touch screens.

<Import of="tooltip">

```tsx
import { Tooltip } from "@lynstack/gom-react/tooltip";
```

</Import>

<Views>

<Guide>

<Example name="tooltip/description">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Tooltip } from "@lynstack/gom-react/tooltip";

/** Two buttons, each with a tooltip that says what clicking it leads to. */
function TooltipDescription(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Tooltip content="Everyone with the link can read it">
        <Button variant="primary">Publish</Button>
      </Tooltip>
      <Tooltip content="Only you can see a draft">
        <Button>Save the draft</Button>
      </Tooltip>
    </div>
  );
}

export { TooltipDescription };
```

</Example>

## Anatomy

A tooltip has four parts, and you write none of them: you pass the text
as `content`, and `Tooltip` renders the overlay. It is shown here as a
static specimen: a real tooltip is open only while its trigger is
hovered or has keyboard focus.

<Anatomy of="tooltip" example="tooltip/description">

| Part         | From      | Element | Description                                                                                                 |
| ------------ | --------- | ------- | ----------------------------------------------------------------------------------------------------------- |
| `positioner` |           | `div`   | Positions the tooltip next to its trigger, on the requested side, or on another when that side has no room. |
| `content`    | `content` | `div`   | The box that holds the text. The trigger is described by it. It takes your `ref`, `id` and `data-*`.        |
| `arrow`      |           | `div`   | Positions the arrow: at the middle of the trigger, on the edge of the content.                              |
| `arrowTip`   |           | `div`   | The arrow itself, a square rotated onto a corner.                                                           |

```tsx
<Tooltip content="…">
  <Button>…</Button>
</Tooltip>
```

</Anatomy>

## Usage

```tsx
import { Button } from "@lynstack/gom-react/button";
import { Tooltip } from "@lynstack/gom-react/tooltip";

<Tooltip content="Everyone with the link can read it">
  <Button>Publish</Button>
</Tooltip>;
```

- The child is the trigger: the one focusable element the tooltip
  describes, such as a [Button](button.md), a link, or a control of
  your own. `content` is the text.
- A tooltip describes, it does not name: the trigger has its own label.
  For the accessible name of an icon-only button, use the `label` of an
  [IconButton](icon-button.md), which shows it in a tooltip itself.
- A tooltip opens on hover and on keyboard focus only. So what it says
  must also be available elsewhere, or be safe to miss: never an error,
  a price, or the only explanation of what a control does.
- It holds text only. Nothing inside a tooltip can receive focus or a
  click.
- It appears above its trigger unless `side` says otherwise, and flips
  to another side when that one has no room.
- `ref`, `id` and `data-*` attributes go to the tooltip's content
  element, which is in the DOM only while the tooltip is open. The
  trigger keeps its own.
- Tooltip ships no built-in text: `content` is yours, so localization
  (i18n) stays in your app.

### When to use

- To add a short description to a control whose label already says
  what it is: what a button does, or what clicking it leads to.

### When not to use

- For the name of an icon-only button, use the `label` of an
  [IconButton](icon-button.md).
- For a description the user must read, such as how to fill in a field,
  use the `description` of the field, on the page
  ([TextField](text-field.md)).
- For an overlay that holds a link, a button or a form, use a
  [Popover](popover.md), which receives focus.
- For a status that tells the user something happened, use a
  [Toast](toast.md) or a [Banner](banner.md), which reach screen
  readers when they appear.

### Do and don't

<Rules>

<Do example="tooltip/description">

**Do** add what helps, in a line or two: what a control does, or what
clicking it leads to.

</Do>

<Dont example="tooltip/must-read">

**Don't** put in a tooltip what the user must read before they act. A
tooltip never opens on touch screens.

</Dont>

</Rules>

## Examples

### Longer text

A tooltip is 240 px wide at most, and longer text wraps. Text of more
than two lines belongs on the page, in a description.

<Example name="tooltip/long">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Tooltip } from "@lynstack/gom-react/tooltip";

/** Text too long for one line wraps, at 240 px. */
function TooltipLong(): ReactNode {
  return (
    <Tooltip content="This voice reads long passages more slowly, so that they are easier to follow">
      <Button variant="outline">Tâm’s voice</Button>
    </Tooltip>
  );
}

export { TooltipLong };
```

</Example>

### On a link

The trigger can be an element of your own, such as a link in a line of
text.

<Example name="tooltip/on-a-link">

```tsx
"use client";

import type { ReactNode } from "react";
import { Tooltip } from "@lynstack/gom-react/tooltip";

/** A link in a line of text, with a tooltip that says where it leads. */
function TooltipOnALink(): ReactNode {
  return (
    <p className="text-sm">
      See{" "}
      <Tooltip content="Opens the page of prices">
        <a
          className="rounded-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          href="#props"
        >
          the plans
        </a>
      </Tooltip>{" "}
      before you upgrade.
    </p>
  );
}

export { TooltipOnALink };
```

</Example>

### Placement

`side` positions the tooltip above its trigger, below it, or next to
it. `start` and `end` follow the text direction: they are left and
right in left-to-right text, and reversed in right-to-left text. When
the side has no room, the tooltip flips to the opposite side, and a
tooltip at the `start` or the `end` with room on neither side appears
above or below the trigger.

<Example name="tooltip/sides">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Tooltip } from "@lynstack/gom-react/tooltip";

/** A tooltip on each side of its trigger: above by default, below, and at the start or the end of the text direction. */
function TooltipSides(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Tooltip content="Above, when no side is given">
        <Button>Top</Button>
      </Tooltip>
      <Tooltip content="Under the button" side="bottom">
        <Button>Bottom</Button>
      </Tooltip>
      <Tooltip content="Where a line starts" side="start">
        <Button>Start</Button>
      </Tooltip>
      <Tooltip content="Where a line ends" side="end">
        <Button>End</Button>
      </Tooltip>
    </div>
  );
}

export { TooltipSides };
```

</Example>

## Props

<Props of="TooltipProps">

| Prop       | Type                                    | Default  | Description                                                                                                                                                                                                                                     |
| ---------- | --------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `content`  | `ReactNode`                             | Required | The text: a line or two that describes the trigger. No link and no button: nothing inside a tooltip can receive focus or a click.                                                                                                               |
| `children` | `Readonly<ReactElement>`                | Required | The trigger: the one focusable element the tooltip describes, such as a `Button` or a link. While the tooltip is open, the trigger references it with `aria-describedby`.                                                                       |
| `side`     | `"bottom" \| "end" \| "start" \| "top"` | `"top"`  | The side of the trigger that the tooltip appears on. `start` and `end` follow the text direction: left and right in left-to-right text, and reversed in right-to-left text. When that side has no room, the tooltip flips to the opposite side. |
| `id`       | `string`                                | —        | The `id` of the tooltip's content element, which the trigger references with `aria-describedby` while the tooltip is open. When omitted, the library generates one. The trigger keeps its own `id`.                                             |
| `ref`      | `Ref<HTMLDivElement>`                   | —        | A ref to the tooltip's content element, a `<div>`, which is in the DOM only while the tooltip is open: `null` until then. The trigger keeps its own `ref`.                                                                                      |
| `data-*`   | `boolean \| number \| string`           | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                       |

</Props>

`tooltipRecipe` takes `classNames` and returns the classes of each part
of a tooltip.

## Keyboard interactions

| Key               | Action                                                                                                                                                                     |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>    | Moves focus to the trigger: the tooltip opens at once. Moving focus away closes it.                                                                                        |
| <kbd>Escape</kbd> | Closes the tooltip. Focus stays on the trigger. In a dialog, a popover or a menu, it closes the tooltip only: the next press closes the overlay that contains the trigger. |

## Accessibility

The accessibility (a11y) of a tooltip rests on `aria-describedby` and on
keyboard access.

- **Role and name.** The content has `role="tooltip"`, and the trigger
  references it with `aria-describedby` while it is open, so a screen
  reader reads the trigger's name, then the tooltip's text.
- **Focus management.** Focus stays on the trigger. The tooltip never
  receives focus, and nothing in it is focusable.
- **Pattern.** It follows the APG
  [Tooltip pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/),
  which the APG marks as work in progress, without task force
  consensus.
- **Hover and focus content.** It meets WCAG 2.2
  [1.4.13 Content on Hover or Focus](https://www.w3.org/TR/WCAG22/#content-on-hover-or-focus):
  <kbd>Escape</kbd> dismisses it without moving the pointer or focus,
  it stays open while the pointer is over it, and it stays open until
  the pointer or focus leaves.
- **Escape in an overlay.** <kbd>Escape</kbd> closes the tooltip and
  nothing else. On a trigger in a [Dialog](dialog.md), a
  [Popover](popover.md) or a [Menu](menu.md), the first press closes
  the tooltip and leaves focus where it is, and the next closes the
  overlay.
- **Scrolling.** Scrolling does not close the tooltip: keyboard focus
  scrolls the page itself to bring a control into view, and the tooltip
  follows its trigger.
- **Keyboard focus only.** It opens for focus that arrived from the
  keyboard (focus-visible), not for the focus a click gives.
- **Touch screens.** A touch never opens a tooltip, and a screen reader
  on a phone reads none, because the trigger is described only while
  the tooltip is open. Put nothing in a tooltip that the user needs.
- **Motion and forced colors.** With reduced motion it opens and closes
  without animation. In forced-colors mode the content and its arrow
  are rendered by their borders.
- **Testing.** Tested in Chromium, WebKit and Firefox with Playwright and axe: opening by
  keyboard focus and by hover, <kbd>Escape</kbd> alone and inside a
  dialog, the `aria-describedby` reference, and axe on an open tooltip
  in both themes and both color schemes. Not tested with a screen
  reader.

[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **Not on touch screens.** There is no long-press tooltip.
- **Uncontrolled only.** There is no `open` prop, and no prop for the
  delays: a tooltip opens after the pointer rests for 400 ms, and
  closes 150 ms after it leaves.
- **Not on a disabled control.** A disabled control receives no pointer
  events and no focus. A control in the loading state (`busy`) ignores
  the pointer too, but keeps focus: its tooltip opens for the keyboard.
- **Not on the trigger of a [Menu](menu.md).** A button passed as a
  menu's `trigger` cannot be wrapped in a tooltip. An
  [IconButton](icon-button.md) there shows its own label.
- **Text only.** For interactive content, use a [Popover](popover.md).
- **Right-to-left.** `start` and `end` follow the text direction of the
  trigger's parent, but the library as a whole does not support
  right-to-left layouts yet.

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component: its
structure, and every value it is rendered with.

### Form

[Props](../architecture.md#props-or-parts): the trigger is its content,
and the text a prop, so that a tooltip with no text fails to compile.
The recipe is `@lynstack/gom-core/tooltip`, and the component
`@lynstack/gom-react/tooltip`.

It is built on the Tooltip of Ark UI, which positions it, times it and
closes it: an overlay next to a control is among what Ark UI is for
([TypeScript and React](../conventions.md#typescript-and-react)). Ark
UI's next major version removes the props that turn off closing by
<kbd>Escape</kbd>, by a click and by scrolling, and keeps a tooltip
open under the pointer unless told otherwise. This component uses one
of them, `closeOnScroll`, to keep open a tooltip that scrolling would
close: that version keeps open one that keyboard focus opened, and
closes one that the pointer opened, which this one keeps open today. It
sets `interactive` itself, so that the tooltip stays open under the
pointer.

Ark UI takes a physical side, so `start` and `end` are converted to
left and right by the text direction of the element that contains the
trigger, read when the trigger renders and each time the tooltip opens
or closes. Ark UI writes a `dir` of its own on the trigger itself.

Ark UI's tooltip is not one of the dismissable layers that a dialog, a
popover or a menu closes by <kbd>Escape</kbd>, so one press would close
the tooltip and the overlay that contains its trigger. While it is
open, the tooltip handles the <kbd>Escape</kbd> keydown on the window,
in the capture phase, with `preventDefault()`, which Ark UI's layers
respect, as they do for an app's `onEscapeKeyDown`. The next major
version replaces that with one `dismissable` function: this is to be
checked again then, and the tests of a tooltip in a dialog fail if it
no longer holds.

### Parts

| Part      | Description                                                                         |
| --------- | ----------------------------------------------------------------------------------- |
| `Tooltip` | The trigger, which is the app's own, and the text in a box whose arrow points at it |

- The trigger is one focusable element. The tooltip adds to it the
  handlers that open and close the tooltip, and the `aria-describedby`
  reference.
- The arrow is rendered by the component, in the color of the content.
  It shows which control the text is about, where controls are close
  together and where the content has shifted in from the edge of the
  viewport.
- The content is rendered in a portal at the end of `<body>`, above
  everything else, on the overlay layer, and only while it is open.
- What a Tooltip and an IconButton share is `tooltip-box.tsx` of the
  React package.

### Size

| What     | Value                                                                |
| -------- | -------------------------------------------------------------------- |
| Content  | As wide as its text, 240 px at most; 4 px of padding above and below |
|          | and 8 px at each side, with a 1 px border                            |
| Corner   | 6 px                                                                 |
| Text     | 12 px on an 18 px line, at weight 500                                |
| Position | 10 px from its trigger, on its `side`, centered on it                |
| Arrow    | A square of 8 px rotated onto a corner, half of it past the          |
|          | content's edge: a point 11 px wide and 5 px long, at the middle of   |
|          | the trigger, 5 px from it, on the edge of the content that faces it  |

- The arrow's point clears the
  [focus ring](../foundations/states.md#focus) of the trigger, which
  ends 4 px from it.
- When its side has no room, the content is 10 px from the trigger on
  the opposite side, and the arrow points the other way. Content at the
  `start` or the `end` that has room on neither side appears above the
  trigger, or below it.
- Where the content would cross the edge of the viewport, it shifts in,
  to 8 px from the edge. The arrow stays at the middle of the trigger,
  and at least 4 px from a corner of the content.
- Text too long for 240 px wraps. No Vietnamese diacritic (stacked tone
  mark) is clipped, on any line.

### Colors

| What    | Value                                                                     |
| ------- | ------------------------------------------------------------------------- |
| Content | `foreground`, with `background` as its text: the page inverted            |
| Arrow   | `foreground`, as the content                                              |
| Border  | Transparent, so that forced-colors mode renders the content and its arrow |

A tooltip is an overlay, and differs from the page by its fill, which
is the page's own text color: it has no shadow
([Design principles](../foundations/design-principles.md)). The pair is
the page's own, measured the other way round; the themes' test takes it
by name.

### States

Of the [states](../foundations/states.md), those that apply:

| State   | What the user sees                                                                              | What happens                                                   |
| ------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Closed  | The trigger                                                                                     | Nothing of the tooltip is in the DOM                           |
| Opening | The content fades in from a scale of 0.97, from its arrow, on whichever side it is, over 140 ms | The trigger references the content. Focus stays on the trigger |
| Open    | The text next to the trigger                                                                    | It follows the trigger when the page is laid out again         |
| Closing | It fades out, over 140 ms                                                                       | It is removed from the DOM once it has faded                   |

- **It opens** after the pointer rests on the trigger for 400 ms, and
  at once when keyboard focus moves to it. While one tooltip is open,
  moving to another trigger opens its tooltip at once, with no fade.
- **It closes** 150 ms after the pointer leaves the trigger and the
  tooltip, when focus leaves, on a click of the trigger, and by
  <kbd>Escape</kbd>, which then closes nothing else.
- **It stays open when the page scrolls**, and follows its trigger.
- **It stays open** while the pointer is over the tooltip itself, so
  that a user who magnifies the screen can move to its text.
- **One is open at a time.**
- **A touch opens none**, and neither does the focus that a click
  gives.
- With reduced motion it opens and closes without animation.
- Pressed, selected, loading (`busy`), disabled, invalid, empty and
  failed do not apply: a tooltip is text.

### Text

`content`. The component ships no built-in text.

### Cases

A tooltip opens above the page, so each
[case](../development.md#what-checks-a-components-styles) renders the
trigger, and the contract test moves to it by keyboard and by pointer
(`apps/site/browser/tooltip.test.ts`). Each is rendered in both themes
and both color schemes. The examples of this page are in English, and
the others in [Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `tooltip/description`, `tooltip/long`,
  `tooltip/on-a-link`, `tooltip/sides`, and `tooltip/must-read`, which
  shows what not to do;
- `tooltip/stacked-accents`, with the Vietnamese diacritics (stacked
  tone marks) Ấ, Ễ, ỗ and ự in text that wraps;
- `tooltip/at-the-edge`, on a trigger at the top corner of the
  viewport: below it, and shifted in;
- `tooltip/busy`, on a button in the loading state, which opens it for
  the keyboard;
- `tooltip/right-to-left`, in right-to-left text: `start` is the right
  of its trigger, and `end` the left;
- `tooltip/beside-without-room`, next to a trigger as wide as its
  container: above it, or below it;
- `tooltip/in-a-dialog`, on a button in a dialog, where
  <kbd>Escape</kbd> closes the tooltip and then the dialog.

How long the pointer rests and how a tooltip appears are stated in
[Motion](../foundations/motion.md), and its text size in
[Typography](../foundations/typography.md).

</Spec>

</Views>
