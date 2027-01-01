# SplitButton

A split button is a main action joined to a button with an arrow, which
opens the other ways to do the same: copy a link, or show it as a QR
code. The usual way takes one click, and the others take two.

<Import of="split-button">

```tsx
import { SplitButton } from "@lynstack/gom-react/split-button";
```

</Import>

<Views>

<Guide>

<Example name="split-button/share">

```tsx
"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import type { ReactElement, ReactNode } from "react";
import { SplitButton } from "@lynstack/gom-react/split-button";

function copyLink(): void {
  // Your app copies the link here.
}

function showCode(): void {
  // Your app shows the QR code here.
}

function email(): void {
  // Your app starts an email with the link here.
}

/** The other ways to share, in a menu that opens from the button it is given. */
function otherWays(trigger: Readonly<ReactElement>): ReactNode {
  return (
    <Menu align="end" trigger={trigger}>
      <MenuItem onSelect={showCode}>Show a QR code</MenuItem>
      <MenuItem onSelect={email}>Send by email</MenuItem>
    </Menu>
  );
}

/** One way to share that most people take, and the others behind the arrow. */
function SplitButtonShare(): ReactNode {
  return (
    <SplitButton
      more={otherWays}
      moreLabel="More ways to share"
      onClick={copyLink}
      variant="primary"
    >
      Copy link
    </SplitButton>
  );
}

export { SplitButtonShare };
```

</Example>

## Anatomy

A split button has four parts, and you write none of them: you pass the
label, the action and what the second button opens, and `SplitButton`
renders each part.

<Anatomy of="split-button" example="split-button/share">

| Part            | From            | Element  | Description                                                           |
| --------------- | --------------- | -------- | --------------------------------------------------------------------- |
| `root`          | `<SplitButton>` | `div`    | The row of the two buttons.                                           |
| `actionTrigger` | `children`      | `button` | The main action.                                                      |
| `trigger`       | `moreLabel`     | `button` | The second button, which opens the `Menu` or the `Popover` of `more`. |
| `indicator`     |                 | `svg`    | The arrow in the second button. It is hidden from screen readers.     |

```tsx
<SplitButton
  onClick={…}
  moreLabel="…"
  more={(trigger) => (
    <Menu align="end" trigger={trigger}>
      …
    </Menu>
  )}
>
  …
</SplitButton>
```

</Anatomy>

## Usage

```tsx
"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import { SplitButton } from "@lynstack/gom-react/split-button";

interface ShareProps {
  onCopy: () => void;
  onShowCode: () => void;
}

export function Share(props: ShareProps) {
  return (
    <SplitButton
      onClick={props.onCopy}
      moreLabel="More ways to share"
      more={(trigger) => (
        <Menu align="end" trigger={trigger}>
          <MenuItem onSelect={props.onShowCode}>Show a QR code</MenuItem>
        </Menu>
      )}
    >
      Copy link
    </SplitButton>
  );
}
```

- `more` receives the second button, and returns the [Menu](menu.md) or
  the [Popover](popover.md) that it opens. Pass the button on as
  `trigger`, with `align="end"`.
- `moreLabel` names the second button, which shows only an arrow. It
  shows in a tooltip, and is the accessible name of the menu.
- The main action is not repeated in the menu: it holds the others only.
- The default `type` is `button`. With `type="submit"` the main action
  submits its form, and the second button never does.
- `ref` and `id` go to the button of the main action, and `data-*`
  attributes to the root.
- SplitButton ships no built-in text: every string is a prop or your own
  content.

### When to use

- For an action with one way that most users take and a few others: copy
  a link or send it, save or save as a copy, export as MP3 or as WAV.
- For an action with settings that few users change, in a popover.

### When not to use

- For several actions of which none is the usual one, use a
  [Menu](menu.md) behind one [Button](button.md).
- For an action with no other way, use a [Button](button.md).
- For actions that have nothing to do with the main one, use a menu of
  their own, behind an [IconButton](icon-button.md).
- For a choice that stays selected, use a
  [SegmentedControl](segmented-control.md) or a [Select](select.md).

### Do and don't

<Rules>

<Do example="split-button/share">

**Do** put other ways to do the main action behind the arrow, and name
the button for them: "More ways to share".

</Do>

<Dont example="split-button/unrelated">

**Don't** put unrelated actions behind the arrow. Nobody looks for
"Sign out" next to "Copy link".

</Dont>

</Rules>

## Examples

### Variants

`variant` takes `primary`, `secondary`, the default, and `outline`, which
are used as those of a [Button](button.md#variants) are.

<Example name="split-button/variants">

```tsx
"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import type { ReactElement, ReactNode } from "react";
import { SplitButton } from "@lynstack/gom-react/split-button";

function exportAs(): void {
  // Your app exports the recording here.
}

/** The other formats, in a menu. */
function formats(trigger: Readonly<ReactElement>): ReactNode {
  return (
    <Menu align="end" trigger={trigger}>
      <MenuItem onSelect={exportAs}>Export as WAV</MenuItem>
      <MenuItem onSelect={exportAs}>Export as FLAC</MenuItem>
    </Menu>
  );
}

/** The three variants: the main action of the page, an ordinary one, and one on a busy background. */
function SplitButtonVariants(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SplitButton
        more={formats}
        moreLabel="Other formats"
        onClick={exportAs}
        variant="primary"
      >
        Primary
      </SplitButton>
      <SplitButton more={formats} moreLabel="Other formats" onClick={exportAs}>
        Secondary
      </SplitButton>
      <SplitButton
        more={formats}
        moreLabel="Other formats"
        onClick={exportAs}
        variant="outline"
      >
        Outline
      </SplitButton>
    </div>
  );
}

export { SplitButtonVariants };
```

</Example>

### Sizes

`size` takes `sm`, `compact` and `md`, which are 32, 36 and 40 px tall.
On touch screens (`pointer: coarse`) each is 44 px.

<Example name="split-button/sizes">

```tsx
"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import type { ReactElement, ReactNode } from "react";
import { SplitButton } from "@lynstack/gom-react/split-button";

function save(): void {
  // Your app saves the page here.
}

/** The other ways to save, in a menu. */
function otherWays(trigger: Readonly<ReactElement>): ReactNode {
  return (
    <Menu align="end" trigger={trigger}>
      <MenuItem onSelect={save}>Save as a copy</MenuItem>
      <MenuItem onSelect={save}>Save as a template</MenuItem>
    </Menu>
  );
}

/** The three sizes: 32, 36 and 40 px tall. On touch screens each is at least 44 px. */
function SplitButtonSizes(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SplitButton
        more={otherWays}
        moreLabel="More ways to save"
        onClick={save}
        size="sm"
      >
        Small
      </SplitButton>
      <SplitButton
        more={otherWays}
        moreLabel="More ways to save"
        onClick={save}
        size="compact"
      >
        Compact
      </SplitButton>
      <SplitButton
        more={otherWays}
        moreLabel="More ways to save"
        onClick={save}
      >
        Medium
      </SplitButton>
    </div>
  );
}

export { SplitButtonSizes };
```

</Example>

### Loading state

`busy` is the loading state of the main action. The second button still
opens, so what it holds can stop the action or do something else
meanwhile. The spinner is your own content.

<Example name="split-button/publishing">

```tsx
"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import type { ReactElement, ReactNode } from "react";
import { Spinner } from "@lynstack/gom-react/spinner";
import { SplitButton } from "@lynstack/gom-react/split-button";
import { useState } from "react";

/** The main action in the loading state (`busy`): it keeps focus and ignores a second click, and the menu still opens, here to stop it. */
function SplitButtonPublishing(): ReactNode {
  const [publishing, setPublishing] = useState(true);

  function menu(trigger: Readonly<ReactElement>): ReactNode {
    return (
      <Menu align="end" trigger={trigger}>
        <MenuItem
          disabled={!publishing}
          onSelect={() => {
            setPublishing(false);
          }}
        >
          Stop publishing
        </MenuItem>
      </Menu>
    );
  }

  return (
    <SplitButton
      busy={publishing}
      more={menu}
      moreLabel="More about publishing"
      onClick={() => {
        setPublishing(true);
      }}
      variant="primary"
    >
      {publishing && <Spinner />}
      {publishing ? "Publishing…" : "Publish"}
    </SplitButton>
  );
}

export { SplitButtonPublishing };
```

</Example>

### With a popover

When the arrow leads to settings of the action, and not to other
actions, return a [Popover](popover.md): it stays open while the user
changes them.

<Example name="split-button/with-popover">

```tsx
"use client";

import type { ReactElement, ReactNode } from "react";
import { Popover } from "@lynstack/gom-react/popover";
import { SplitButton } from "@lynstack/gom-react/split-button";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

function copyLink(): void {
  // Your app copies the link here.
}

/** Settings of the action rather than other actions: they open in a popover, which stays open while the user changes them. */
function SplitButtonWithPopover(): ReactNode {
  const [editable, setEditable] = useState(false);

  function settings(trigger: Readonly<ReactElement>): ReactNode {
    return (
      <Popover align="end" title="Link settings" trigger={trigger}>
        <Switch
          checked={editable}
          label="Anyone with the link can edit"
          onCheckedChange={setEditable}
        />
      </Popover>
    );
  }

  return (
    <SplitButton
      more={settings}
      moreLabel="Link settings"
      onClick={copyLink}
      variant="outline"
    >
      Copy link
    </SplitButton>
  );
}

export { SplitButtonWithPopover };
```

</Example>

## Props

<Props of="SplitButtonProps">

| Prop        | Type                                             | Default       | Description                                                                                                                                                                                               |
| ----------- | ------------------------------------------------ | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `ReactNode`                                      | Required      | The label of the main action. It may include an icon before the text.                                                                                                                                     |
| `onClick`   | `(event: MouseEvent<HTMLButtonElement>) => void` | —             | Called with the click event when the user clicks the main action. Not called while `busy` or `disabled`.                                                                                                  |
| `moreLabel` | `string`                                         | Required      | The accessible name of the second button, which is also the text of its tooltip. It says what the button opens: "More ways to share", not "More". It names the menu too.                                  |
| `more`      | `(trigger: Readonly<ReactElement>) => ReactNode` | Required      | Returns the `Menu` or the `Popover` that the second button opens. Pass the button it receives as its `trigger`, and `align="end"`, so that it lines up with the end of the split button.                  |
| `variant`   | `"outline" \| "primary" \| "secondary"`          | `"secondary"` | What the main action is for.                                                                                                                                                                              |
| `size`      | `"compact" \| "md" \| "sm"`                      | `"md"`        | The minimum height: 32, 36 or 40 px.                                                                                                                                                                      |
| `busy`      | `boolean`                                        | `false`       | The loading state of the main action: it ignores clicks, submits nothing and is exposed as `aria-disabled`, and keeps focus. The second button still opens.                                               |
| `disabled`  | `boolean`                                        | `false`       | The native `disabled` attribute, on both buttons, for actions that are not available yet. For an action in progress, use `busy`.                                                                          |
| `type`      | `"button" \| "submit"`                           | `"button"`    | The native button type of the main action. Only `"submit"` submits a form.                                                                                                                                |
| `className` | `string`                                         | —             | Classes for layout only, on the root: margin, width, grid placement.                                                                                                                                      |
| `id`        | `string`                                         | —             | The `id` of the main action's button.                                                                                                                                                                     |
| `ref`       | `Ref<HTMLButtonElement>`                         | —             | A ref to the main action's button.                                                                                                                                                                        |
| `data-*`    | `boolean \| number \| string`                    | —             | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

`splitButtonRecipe`, exported beside the component, takes `variant`,
`size` and `classNames`, and returns the class names of each part.

## Keyboard interactions

| Key                                                     | Action                                                                                        |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>                                          | Moves focus to the main action, then to the second button, whose name then shows in a tooltip |
| <kbd>Enter</kbd>, <kbd>Space</kbd> on the main action   | Does the action                                                                               |
| <kbd>Enter</kbd>, <kbd>Space</kbd> on the second button | Opens the menu or the popover                                                                 |
| <kbd>↓</kbd> on the second button                       | Opens the menu, as on the trigger of any [Menu](menu.md#keyboard-interactions)                |
| <kbd>Escape</kbd>                                       | Closes the menu or the popover, and returns focus to the second button                        |

In a [Toolbar](toolbar.md#keyboard-interactions) the two buttons are two
tools: the arrow keys move from one to the other.

## Accessibility

Accessibility (a11y) of the split button:

- **Two buttons.** Each is a native `<button>` with a name of its own: a
  screen reader meets "Copy link", then "More ways to share". The second
  has `aria-haspopup` and `aria-expanded`, as the
  [APG Menu Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/)
  asks.
- **Focus.** Each button has its own
  [focus ring](../foundations/states.md#focus), which is never covered by
  the button beside it.
- **Loading state.** With `busy` the main action has
  `aria-disabled="true"` and keeps focus. Nothing is announced when
  `busy` changes: to say how the action ended, use
  [`announce`](../foundations/states.md#announcing-a-change).
- **Target size.** Each button is at least 44 by 44 px on touch screens
  (`pointer: coarse`).
- **Forced colors.** Each button has a border that forced-colors mode
  renders, so the two are told apart.

Automated tests cover the names, the keyboard interactions, the focus
rings, the touch sizes, forced colors and axe on every state. Not tested
with a screen reader.

[Icons](../guides/icons.md) has the icon size for each component.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- There are no `xs` and `lg` sizes, and no variant for an action that
  deletes: such an action asks for a confirmation, not for other ways.
- The arrow is always the same icon, and always at the end.
- `busy` renders no spinner and changes no text: your app does both.
- The main action takes no other attribute of a `<button>`, such as
  `name` or `aria-describedby`.
- `more` is a function, so a file that renders a SplitButton is a client
  component ([Server rendering](../guides/server-rendering.md)).

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): one control, whose label is
its content. What the second button opens is the app's own Menu or
Popover, so it is a function that is given the button: the split button
takes none of their props, and depends on neither. The recipe is
`@lynstack/gom-core/split-button`, and the component
`@lynstack/gom-react/split-button`.

### Colors

Those of a [Button](button.md#colors) of the same variant, on both
buttons, each hovered alone.

- Between two fills is a gap of 1 px, where the page shows: it needs no
  color of its own, and holds in every theme.
- In `outline` the two share one line, in `input`: the end border of the
  main action. The second button has no start border.
- The second button keeps its hover fill while what it opens is open.

### Measures

| Size      | Height | Second button | Outer corners | Arrow |
| --------- | ------ | ------------- | ------------- | ----- |
| `sm`      | 32 px  | 32 px wide    | 10 px         | 16 px |
| `compact` | 36 px  | 36 px wide    | 10 px         | 16 px |
| `md`      | 40 px  | 40 px wide    | 12 px         | 20 px |

- The text, the padding and the gap after an icon are those of a
  [Button](button.md#measures) of that size.
- The corners where the two buttons meet are square.
- A label too long for its line wraps, and the second button grows as
  tall as the first.
- With a width (`className="w-full"`) the main action takes the room, and
  the second button keeps its width.
- On touch screens (`pointer: coarse`) every size is 44 px tall, and the
  second button 44 px wide.

### States

Of the [states](../foundations/states.md), those that apply:

| State    | What the user sees                                                  | Behavior                                                                                               |
| -------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| At rest  | The variant                                                         |                                                                                                        |
| Hovered  | The hover fill, on the button under the pointer                     | Only where a pointer hovers                                                                            |
| Focused  | The [focus ring](../foundations/states.md#focus) around that button | On keyboard focus only (`:focus-visible`)                                                              |
| Pressed  | A scale of 0.97 of that button, over 120 ms                         | Not with reduced motion                                                                                |
| Open     | The second button keeps its hover fill                              | `aria-expanded="true"`                                                                                 |
| Busy     | The main action dimmed to half                                      | `aria-disabled="true"` on the main action, which ignores a press and keeps focus. The second one opens |
| Disabled | Both dimmed to half                                                 | The native `disabled` on both                                                                          |

### Text

`children`, the label of the main action, and `moreLabel`, the name of
the second button. The component ships no built-in text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `split-button/share`,
  `split-button/variants`, `split-button/sizes`,
  `split-button/publishing`, `split-button/with-popover` and
  `split-button/unrelated`;
- `split-button/primary`, `split-button/secondary` and
  `split-button/outline`, at `md`;
- `split-button/sm` and `split-button/compact`;
- `split-button/busy` and `split-button/disabled`;
- `split-button/stacked-accents`, with Ấ, Ễ, ỗ and ự;
- `split-button/long-label`, in a narrow column, and
  `split-button/full-width`.

Hovered, focused, pressed and open are not cases: the contract test puts
a split button in each (`apps/site/browser/split-button.test.ts`).

</Spec>

</Views>
