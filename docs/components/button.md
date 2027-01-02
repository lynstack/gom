# Button

A button triggers an action when the user clicks it: save, send, delete,
open. Use it for an action on the current page, and a link for
navigation.

<Import of="button">

```tsx
import { Button } from "@lynstack/gom-react/button";
```

</Import>

<Views>

<Guide>

<Example name="button/variants">

```tsx
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** Each variant. The variant tells the user what the action is for. */
function ButtonVariants(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Save changes</Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="outline">Export</Button>
      <Button variant="ghost">Skip</Button>
      <Button variant="destructive">Delete forever</Button>
      <Button variant="destructive-ghost">Delete…</Button>
      <Button variant="destructive-outline">Stop sharing</Button>
      <Button variant="link">View all</Button>
      <Button variant="active">Password on</Button>
      <Button variant="success">2 devices</Button>
      <Button variant="warning">Offline</Button>
    </div>
  );
}

export { ButtonVariants };
```

</Example>

## Usage

```tsx
import { Button } from "@lynstack/gom-react/button";

function SaveButton({ onSave }: { onSave: () => void }) {
  return (
    <Button variant="primary" onClick={onSave}>
      Save changes
    </Button>
  );
}
```

- The children are the label. Button ships no built-in text.
- The default variant is `secondary`, so you ask for the one main action
  of a view by name: `variant="primary"`.
- The default `type` is `button`, so a button inside a form submits it
  only with `type="submit"`.
- `type="reset"` is the browser's native reset. It restores uncontrolled
  fields to their initial values and fires no change event. A controlled
  component (`checked` with `onCheckedChange`, `value` with
  `onValueChange`) receives nothing, so reset your own state in the
  form's `onReset`.
- Button accepts every native `<button>` attribute, `ref`, `id` and
  `data-*` included.

### When to use

- For an action on the current page: save, send, delete, open a dialog.
- To submit or reset a form, with `type="submit"` or `type="reset"`.

### When not to use

- For navigation to another page, use a link. To make a link look like a
  button, see [A link that looks like a button](#a-link-that-looks-like-a-button).
- For an action with a few other ways to do it, use a
  [SplitButton](split-button.md).
- For a button that shows only an icon, use
  [IconButton](icon-button.md), which requires an accessible name.
- For a button that stays pressed, use [ToggleButton](toggle-button.md)
  among the tools of an editor, [Switch](switch.md) for a setting, or
  [SegmentedControl](segmented-control.md) for one choice out of a few.
- For a row of related tool buttons that is one Tab stop, wrap them in a
  [Toolbar](toolbar.md).

### Do and don't

<Rules>

<Do example="button/one-primary">

**Do** give a view one primary button, for the action most users came
for. The other buttons are quieter: `secondary`, `outline`, `ghost`.

</Do>

<Dont example="button/two-primary">

**Don't** put two primary buttons side by side. Neither tells the user
which action is the main one.

</Dont>

</Rules>

## Examples

### Variants

The `variant` prop says what the action is for. The example
at the top of this page shows each.

| Variant               | Use for                                                                    |
| --------------------- | -------------------------------------------------------------------------- |
| `primary`             | The main action of a view: one, rarely two                                 |
| `secondary`           | A less prominent action beside a primary one                               |
| `outline`             | An action that needs a visible border                                      |
| `ghost`               | An action in a toolbar or a row, among others                              |
| `destructive`         | An action that deletes, after the user has confirmed                       |
| `destructive-ghost`   | An action that offers to delete and confirms first; a retry after an error |
| `destructive-outline` | The same, where the button needs a visible border, beside `outline` ones   |
| `link`                | An action that reads as text, beside a heading                             |
| `active`              | Opening what is on now: a menu whose choice holds, a setting that is set   |
| `success`             | Opening the details of what goes well: in sync, connected                  |
| `warning`             | Opening the details of what needs a look: offline, about to expire         |

The last three say a state as well as an action. Their color is never
the only sign of it: the label or the icon says it too. For a button
that itself turns something on and off, use
[ToggleButton](toggle-button.md); for a state that opens nothing, use
[Badge](badge.md).

### Sizes

The `size` prop takes `xs`, `sm`, `compact`, `md` and `lg`, which are
28, 32, 36, 40 and 48 px tall. Use `xs` for an action inside something
small: a list row, a chip, the line under a field. Use `compact` where
`md` is too tall and `sm` too small, such as the header of a page, and
give every button of that row the same size. On touch screens
(`pointer: coarse`) every button is at least 44 px in each direction.

<Example name="button/sizes">

```tsx
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** The five sizes: 28, 32, 36, 40 and 48 px tall. */
function ButtonSizes(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button size="compact">Compact</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}

export { ButtonSizes };
```

</Example>

### With an icon

Put your own icon before or after the text, with `aria-hidden="true"`:
the text is the accessible name.
[Icons](../guides/icons.md) lists those of the library.

<Example name="button/with-icon">

```tsx
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** An icon your app supplies: 16 px, and hidden from screen readers, because the text is the accessible name. */
function ButtonWithIcon(): ReactNode {
  return (
    <Button>
      <svg
        aria-hidden="true"
        className="size-4 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 16 16"
      >
        <path d="M8 2.5v8m0 0 3-3m-3 3-3-3M3 13.5h10" />
      </svg>
      Download
    </Button>
  );
}

export { ButtonWithIcon };
```

</Example>

### Loading state

`busy` is the loading state: an action is in progress. The button
ignores clicks, submits nothing, is exposed as `aria-disabled` and keeps
focus. `disabled` is for an action that is not available yet: the button
cannot be focused. The two look the same, so change the label too, and
optionally put a [Spinner](spinner.md) in place of the button's icon.
Button renders no spinner itself: the action in progress may belong to
another button beside it.

<Example name="button/saving">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** A button in the loading state (`busy`) while it saves: it keeps focus and ignores a second click. */
function ButtonSaving(): ReactNode {
  const [saving, setSaving] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        busy={saving}
        onClick={() => {
          setSaving(true);
        }}
        variant="primary"
      >
        {saving ? "Saving…" : "Save changes"}
      </Button>
      <Button
        disabled={!saving}
        onClick={() => {
          setSaving(false);
        }}
      >
        Stop
      </Button>
    </div>
  );
}

export { ButtonSaving };
```

</Example>

### A link that looks like a button

Navigation is a link, which the user can open in a new tab. To make one
look like a button, put `buttonRecipe`, exported beside the component,
on your own `<a>` or router link.

<Example name="button/as-link">

```tsx
import type { ReactNode } from "react";
import { buttonRecipe } from "@lynstack/gom-react/button";

/** A link that must look like a button: the button recipe on an `<a>`, which stays a link. */
function ButtonAsLink(): ReactNode {
  return (
    <a className={buttonRecipe({ variant: "outline" })} href="#props">
      See the props
    </a>
  );
}

export { ButtonAsLink };
```

</Example>

## Props

<Props of="ButtonProps">

| Prop        | Type                                                                                                                                                                | Default       | Description                                                                                                                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `ReactNode`                                                                                                                                                         | Required      | The label. It may include an icon before or after the text.                                                                                                                                              |
| `variant`   | `"primary" \| "secondary" \| "outline" \| "ghost" \| "destructive" \| "destructive-ghost" \| "destructive-outline" \| "link" \| "active" \| "success" \| "warning"` | `"secondary"` | What the action is for.                                                                                                                                                                                  |
| `size`      | `"xs" \| "sm" \| "compact" \| "md" \| "lg"`                                                                                                                         | `"md"`        | The minimum height: 28, 32, 36, 40 or 48 px. `compact`, 36 px, is for a row of buttons in a page's header, beside fields and chips.                                                                      |
| `busy`      | `boolean`                                                                                                                                                           | `false`       | The loading state: an action is in progress, the button's own or one started beside it. The button ignores clicks, submits nothing and is exposed as `aria-disabled`. Unlike `disabled`, it keeps focus. |
| `disabled`  | `boolean`                                                                                                                                                           | `false`       | The native `disabled` attribute, for an action that is not available yet. The button cannot be clicked or focused. For an action in progress, use `busy`.                                                |
| `type`      | `"button" \| "reset" \| "submit"`                                                                                                                                   | `"button"`    | The native button type. Only `"submit"` submits a form.                                                                                                                                                  |
| `className` | `string`                                                                                                                                                            | —             | Classes for layout only: margin, width, grid placement.                                                                                                                                                  |

</Props>

Button also accepts every native `<button>` attribute: `onClick`,
`form`, `name`, `value`, `aria-*`, `id`, `ref` and `data-*`.

`buttonRecipe`, exported beside the component, takes `variant`, `size`
and `className`, and returns the class names of a button.

## Keyboard interactions

| Key                                | Action                                                                                  |
| ---------------------------------- | --------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>                     | Moves focus to the button, in page order                                                |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Activates the button                                                                    |
| <kbd>Enter</kbd> in a form field   | Activates the form's submit button, unless that button is in the loading state (`busy`) |

## Accessibility

Accessibility (a11y) of the button:

- **Role and name.** It is a native `<button>`, which is how the
  [APG Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)
  asks for a button to be built. Its accessible name is its label.
- **Focus.** The [focus ring](../foundations/states.md#focus) shows on
  keyboard focus (`:focus-visible`).
- **Loading state.** A button with `busy` has `aria-disabled="true"` and
  stays focusable, so a keyboard user who activated it keeps their
  place. Nothing is announced when `busy` changes: to tell a screen
  reader user how the action ended, use
  [`announce`](../foundations/states.md#announcing-a-change).
- **Disabled.** A button with `disabled` has the native attribute: it
  leaves the Tab order.
- **Not color alone.** A loading button and a disabled button are both
  dimmed. Change the label too, or say what is happening beside the
  button.
- **Target size.** At least 44 by 44 px on touch screens
  (`pointer: coarse`).
- **Forced colors and reduced motion.** Every variant has a 1 px border,
  so each renders as a button in forced-colors mode. The scale on click
  is off with `prefers-reduced-motion`.

Automated tests cover the role and name, the keyboard interactions, the
focus ring and axe on every state. Not tested with a screen reader.

[Icons](../guides/icons.md) has the icon size for each component.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- `busy` renders no spinner and changes no text: your app does both.
- Button always renders a `<button>`. There is no `asChild` or `as`
  prop: for a link, use `buttonRecipe` on your own element.
- There are no icon props. An icon is part of the children, and your
  app sizes it: 16 px, or 14 px in `xs`.
- There is no full-width prop: pass `className="w-full"`.
- A long label wraps and the button grows. It is never truncated.
- There is no button group component. For a row of tools, use
  [Toolbar](toolbar.md); for one action with more behind an arrow, use
  [SplitButton](split-button.md).

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): one element, a native
`<button>`. The recipe is `@lynstack/gom-core/button`, and the component
`@lynstack/gom-react/button`.

### Colors

| Variant               | At rest                                                  | Hovered                                      |
| --------------------- | -------------------------------------------------------- | -------------------------------------------- |
| `primary`             | `primary`, with `primary-foreground`                     | `primary` at 90%                             |
| `secondary`           | `secondary`, with `secondary-foreground`                 | `accent`                                     |
| `outline`             | `card`, with `foreground` and a border in `input`        | `accent`                                     |
| `ghost`               | No fill, with `muted-foreground`                         | `accent`, and `foreground`                   |
| `destructive`         | `destructive`, with `destructive-foreground`             | `destructive` at 90%                         |
| `destructive-ghost`   | No fill, with `destructive`                              | `destructive` at 10%                         |
| `destructive-outline` | `card`, with `destructive` and a border in `destructive` | `destructive`, with `destructive-foreground` |
| `link`                | No fill, with `primary`                                  | `primary` at 10%                             |
| `active`              | `primary` at 10%, with `primary`                         | `primary` at 15%                             |
| `success`             | `success`, with `success-foreground`                     | `success` at 80%                             |
| `warning`             | `warning`, with `warning-foreground`                     | `warning` at 80%                             |

Every variant has a 1 px border, transparent on all but `outline` and
`destructive-outline`, so that forced-colors mode renders each as a
button.

### Measures

The heights and corners are those that
[Sizes](../foundations/size-and-shape.md#sizes) and
[Shape](../foundations/size-and-shape.md#shape) state.

| Size      | Text                   | Padding at each side | Gap between an icon and the text |
| --------- | ---------------------- | -------------------- | -------------------------------- |
| `xs`      | 12 px on an 18 px line | 8 px                 | 4 px                             |
| `sm`      | 14 px on a 20 px line  | 12 px                | 6 px                             |
| `compact` | 14 px on a 20 px line  | 12 px                | 6 px                             |
| `md`      | 14 px on a 20 px line  | 16 px                | 8 px                             |
| `lg`      | 16 px on a 24 px line  | 20 px                | 8 px                             |

- The font weight is 500 in every variant and size.
- The height is a minimum. A label too long for its line wraps,
  centered, and the button grows: it is never truncated, because a word
  lost from an action changes what the action says.
- An icon beside the text is supplied by the app: 14 px in `xs`, and
  16 px in the other sizes.
- On touch screens (`pointer: coarse`) `xs`, `sm`, `compact` and `md`
  are 44 px tall, and every button is at least 44 px wide.
- The width is the label's. An app that wants a button as wide as its
  column adds `w-full` with `className`, which
  [adds only layout](../conventions.md#classes).

### States

Of the [states](../foundations/states.md), those that apply:

| State    | What the user sees                               | Behavior                                                                                                         |
| -------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| At rest  | The variant                                      |                                                                                                                  |
| Hovered  | The variant's hover fill, over 150 ms            | Only where a pointer hovers: a tap leaves no hover behind                                                        |
| Focused  | The [focus ring](../foundations/states.md#focus) | On keyboard focus only (`:focus-visible`)                                                                        |
| Pressed  | A scale of 0.97, over 120 ms                     | Not with reduced motion                                                                                          |
| Busy     | Dimmed to half, as disabled is                   | `aria-disabled="true"`. A click, Enter and Space do nothing, and a submit button submits nothing. It keeps focus |
| Disabled | Dimmed to half                                   | The native `disabled`: it cannot be focused or clicked                                                           |

Selected, open, invalid, loading (a skeleton), empty and failed do not
apply to a button on its own.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, as the page has, and every other case
in [Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `button/variants`, `button/sizes`,
  `button/with-icon`, `button/saving`, `button/as-link`,
  `button/one-primary` and `button/two-primary`;
- one for each variant, at `md`: `button/primary` to `button/warning`;
- `button/xs`, `button/sm`, `button/compact` and `button/lg`;
- `button/primary-busy` and `button/primary-disabled`;
- `button/stacked-accents`, with Ấ, Ễ, ỗ and ự in each size;
- `button/long-label`, in a narrow column.

Hovered, focused and pressed are not cases: the contract test puts a
button in each (`apps/site/browser/button.test.ts`).

</Spec>

</Views>
