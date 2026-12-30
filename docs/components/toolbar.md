# Toolbar

A toolbar groups the tools that act on one thing: the formatting of a
text, the actions on a recording. It is one Tab stop: <kbd>Tab</kbd>
moves into it and out of it, and the arrow keys move from one tool to
the next (a roving tabindex).

<Import of="toolbar">

```tsx
import { Toolbar, ToolbarSeparator } from "@lynstack/gom-react/toolbar";
```

</Import>

<Views>

<Guide>

<Example name="toolbar/formatting">

```tsx
"use client";

import { Toolbar, ToolbarSeparator } from "@lynstack/gom-react/toolbar";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { useState } from "react";

/** A line icon supplied by the app, 16 px. The `label` of its tool is its accessible name. */
function icon(path: string): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d={path} />
    </svg>
  );
}

const UNDO = "M3 6.5h6.5a3.5 3.5 0 0 1 0 7H6M3 6.5l3-3M3 6.5l3 3";
const REDO = "M13 6.5H6.5a3.5 3.5 0 0 0 0 7H10M13 6.5l-3-3M13 6.5l-3 3";
const BOLD = "M5 3h3.5a2.5 2.5 0 0 1 0 5H5zM5 8h4.25a2.5 2.5 0 0 1 0 5H5z";
const ITALIC = "M7 3h5M4 13h5M9.5 3l-3 10";

/** The tools of a text editor, as one Tab stop: two actions, a separator, and two formats that are on or off. Of undo and redo, the one with nothing to do is disabled, and focus moves from it to the other. */
function ToolbarFormatting(): ReactNode {
  const [undone, setUndone] = useState(false);
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  return (
    <Toolbar label="Formatting">
      <IconButton
        disabled={undone}
        label="Undo"
        onClick={() => {
          setUndone(true);
        }}
        size="sm"
      >
        {icon(UNDO)}
      </IconButton>
      <IconButton
        disabled={!undone}
        label="Redo"
        onClick={() => {
          setUndone(false);
        }}
        size="sm"
      >
        {icon(REDO)}
      </IconButton>
      <ToolbarSeparator />
      <ToggleButton
        icon={icon(BOLD)}
        label="Bold"
        labelHidden
        onPressedChange={setBold}
        pressed={bold}
        size="sm"
      />
      <ToggleButton
        icon={icon(ITALIC)}
        label="Italic"
        labelHidden
        onPressedChange={setItalic}
        pressed={italic}
        size="sm"
      />
    </Toolbar>
  );
}

export { ToolbarFormatting };
```

</Example>

## Anatomy

A toolbar has two parts, and your app writes both. The tools are your
own content: components of the library, each with its own page.

<Anatomy of="toolbar" example="toolbar/formatting">

| Part        | From                 | Element              | Description                                                                            |
| ----------- | -------------------- | -------------------- | -------------------------------------------------------------------------------------- |
| `root`      | `<Toolbar>`          | `div role="toolbar"` | The row of tools, named by its `label`. It has no background and no border of its own. |
| `separator` | `<ToolbarSeparator>` | `hr`                 | The line between two groups of tools. The arrow keys skip it.                          |

```tsx
<Toolbar label="…">
  <IconButton label="…" />
  <ToolbarSeparator />
  <ToggleButton label="…" />
</Toolbar>
```

</Anatomy>

## Usage

```tsx
"use client";

import { IconButton } from "@lynstack/gom-react/icon-button";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { Toolbar, ToolbarSeparator } from "@lynstack/gom-react/toolbar";
import type { ReactNode } from "react";
import { useState } from "react";

interface FormattingToolbarProps {
  readonly icons: {
    readonly undo: ReactNode;
    readonly redo: ReactNode;
    readonly bold: ReactNode;
  };
  readonly onUndo: () => void;
  readonly onRedo: () => void;
}

function FormattingToolbar({ icons, onUndo, onRedo }: FormattingToolbarProps) {
  const [bold, setBold] = useState(false);
  return (
    <Toolbar label="Formatting">
      <IconButton label="Undo" onClick={onUndo} size="sm">
        {icons.undo}
      </IconButton>
      <IconButton label="Redo" onClick={onRedo} size="sm">
        {icons.redo}
      </IconButton>
      <ToolbarSeparator />
      <ToggleButton
        icon={icons.bold}
        label="Bold"
        labelHidden
        onPressedChange={setBold}
        pressed={bold}
        size="sm"
      />
    </Toolbar>
  );
}
```

- The children are the tools: a [Button](button.md), an
  [IconButton](icon-button.md), a [ToggleButton](toggle-button.md), the
  trigger of a [Menu](menu.md), a link. They are 4 px apart. Give them
  all the same size: `sm` in a dense row.
- `label` is the accessible name of the toolbar. It is required, because
  the toolbar shows no heading of its own. It says what the tools act
  on.
- A `ToolbarSeparator` stands between two groups of tools.
- A tool that is not available yet is `disabled`, and the arrow keys
  skip it. When the focused tool becomes disabled, as undo does after
  the last step is undone, focus moves to the nearest tool that can
  receive it.
- A toolbar is only the row. Its container supplies a background and a
  border: the bar of a [Card](card.md), the header of a page.
- `ref` and `id` go to the toolbar element, and those of a
  `ToolbarSeparator` to its `<hr>`. Both accept `data-*` attributes,
  such as a `data-testid`.
- The toolbar sets `tabindex` on each tool, to decide which one
  <kbd>Tab</kbd> stops at. A `tabIndex` you pass to a tool is replaced
  while the tool is in the toolbar.

### When to use

- For three or more tools that act on the same thing, so that keyboard
  users pass them in one Tab stop.

### When not to use

- For one or two buttons, use the buttons alone: <kbd>Tab</kbd> reaches
  them as fast.
- For one choice out of a few, use a
  [SegmentedControl](segmented-control.md).
- For a list of actions that opens from a button, use a
  [Menu](menu.md).
- To show one section of a page at a time, use [Tabs](tabs.md).
- Do not put a [TextField](text-field.md), a
  [SegmentedControl](segmented-control.md) or a
  [RadioGroup](radio-group.md) inside a toolbar: they use the arrow keys
  themselves. Place them beside it.

### Do and don't

<Rules>

<Do example="toolbar/over-a-text">

**Do** use a toolbar for three or more tools that act on the same thing,
so that keyboard users pass them in one Tab stop.

</Do>

<Dont example="toolbar/of-two">

**Don't** make a toolbar of one or two buttons. <kbd>Tab</kbd> reaches
them as fast, and a screen reader announces a group that groups nothing.

</Dont>

</Rules>

## Examples

### Above a text area

A toolbar above a text area, in a [Card](card.md) with
`variant="field"` that frames both. The toolbar has no padding and no
border of its own: here a `<div>` of the example gives the bar 8 px of
padding and the border under it.

<Example name="toolbar/over-a-text">

```tsx
"use client";

import { Toolbar, ToolbarSeparator } from "@lynstack/gom-react/toolbar";
import { Card } from "@lynstack/gom-react/card";
import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { useState } from "react";

/** A line icon supplied by the app, 16 px. The `label` of its tool is its accessible name. */
function icon(path: string): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d={path} />
    </svg>
  );
}

const BOLD = "M5 3h3.5a2.5 2.5 0 0 1 0 5H5zM5 8h4.25a2.5 2.5 0 0 1 0 5H5z";
const ITALIC = "M7 3h5M4 13h5M9.5 3l-3 10";
const QUOTE = "M3 4v8M6.5 5h7M6.5 8h7M6.5 11h4.5";
const BULLETS = "M6 4h7.5M6 8h7.5M6 12h7.5M2.75 4h.01M2.75 8h.01M2.75 12h.01";

/** The bar above the text area: 8 px of padding and a bottom border, which the toolbar does not have itself. */
function bar(tools: ReactNode): ReactNode {
  return <div className="border-b border-border p-2">{tools}</div>;
}

/** The formats that are on, by name. */
type Formats = Readonly<Record<string, boolean>>;

/** A toolbar above a text area, in a card that frames both: the card supplies the background and the outer border, and the toolbar is only the row. */
function ToolbarOverAText(): ReactNode {
  const [formats, setFormats] = useState<Formats>({ Bold: true });

  function tool(label: string, path: string): ReactNode {
    return (
      <ToggleButton
        icon={icon(path)}
        label={label}
        labelHidden
        onPressedChange={(pressed: boolean) => {
          setFormats({ ...formats, [label]: pressed });
        }}
        pressed={formats[label] === true}
        size="sm"
      />
    );
  }

  const tools = (
    <Toolbar label="Formatting">
      {tool("Bold", BOLD)}
      {tool("Italic", ITALIC)}
      <ToolbarSeparator />
      {tool("Quote", QUOTE)}
      {tool("Bulleted list", BULLETS)}
    </Toolbar>
  );

  return (
    <Card className="w-full max-w-md" padding="none" variant="field">
      {bar(tools)}
      <textarea
        aria-label="Note"
        className="block min-h-24 w-full resize-none px-4 py-3 text-sm/6 outline-none"
        defaultValue="The first take is the one to keep."
      />
    </Card>
  );
}

export { ToolbarOverAText };
```

</Example>

### Overflow

Tools that do not fit the width continue on a second line, 4 px below
the first. With `overflow="scroll"` the toolbar stays on one line, which
scrolls horizontally with no visible scrollbar: use it for a bar with
room for only one line, such as one above a phone's keyboard. The arrow
keys reach every tool, and the toolbar scrolls to the tool that receives
focus.

<Example name="toolbar/scrolled">

```tsx
"use client";

import { Toolbar, ToolbarSeparator } from "@lynstack/gom-react/toolbar";
import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { useState } from "react";

/** The heading levels, by label. */
const LEVELS = ["H1", "H2", "H3", "H4", "H5", "H6"] as const;

/** A heading icon, supplied by the app, 16 px. */
function headingIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="M4 3v10M12 3v10M4 8h8" />
    </svg>
  );
}

/** A toolbar of one line, as above a phone's keyboard: the tools that do not fit are reached by scrolling horizontally, and with the arrow keys. */
function ToolbarScrolled(): ReactNode {
  const [level, setLevel] = useState("H2");
  return (
    <div className="w-full max-w-64 rounded-xl border border-border bg-card">
      <Toolbar label="Heading" overflow="scroll">
        <ToggleButton
          icon={headingIcon()}
          label="Heading"
          labelHidden
          onPressedChange={(pressed: boolean) => {
            setLevel(pressed ? "H1" : "");
          }}
          pressed={level !== ""}
          size="sm"
        />
        <ToolbarSeparator />
        {LEVELS.map((one: string) => (
          <ToggleButton
            key={one}
            label={one}
            onPressedChange={(pressed: boolean) => {
              setLevel(pressed ? one : "");
            }}
            pressed={level === one}
            size="sm"
          />
        ))}
      </Toolbar>
    </div>
  );
}

export { ToolbarScrolled };
```

</Example>

## Props

<Props of="ToolbarProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`     | `string`                      | Required | The accessible name, which is not visible. It says what the tools act on: "Formatting", "Recording".                                                                                                                      |
| `children`  | `ReactNode`                   | Required | The tools: each a `Button`, an `IconButton`, a `ToggleButton`, a `SplitButton`, the trigger of a `Menu` or a link, with a `ToolbarSeparator` between two groups of them. Use at least three: fewer do not need a toolbar. |
| `overflow`  | `"scroll" \| "wrap"`          | `"wrap"` | How the toolbar handles tools that do not fit its width: `wrap` continues on a second line, and `scroll` keeps one line that scrolls horizontally, for a bar with room for only one line.                                 |
| `className` | `string`                      | —        | Classes for layout only: margin, width, placement in a row.                                                                                                                                                               |
| `id`        | `string`                      | —        | The `id` of the toolbar element. Without it, the element has none.                                                                                                                                                        |
| `ref`       | `Ref<HTMLDivElement>`         | —        | A ref to the toolbar element, the `<div>` with the role `toolbar`, to measure it or to scroll it into view. Focus goes to a tool, never to this element.                                                                  |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                 |

</Props>

### Props of ToolbarSeparator

<Props of="ToolbarSeparatorProps">

| Prop     | Type                          | Default | Description                                                                                                                                                                                               |
| -------- | ----------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`     | `string`                      | —       | The `id` of the separator element. Without it, the element has none.                                                                                                                                      |
| `ref`    | `Ref<HTMLHRElement>`          | —       | A ref to the separator element, an `<hr>`.                                                                                                                                                                |
| `data-*` | `boolean \| number \| string` | —       | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

`toolbarRecipe`, exported beside the components, takes `overflow` and
`classNames`, and returns the class names of each part.

## Keyboard interactions

| Key                                | Action                                                                                                   |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>                     | Moves focus into the toolbar: to the tool that had focus last, or to the first. Pressed again, leaves it |
| <kbd>→</kbd>                       | Moves focus to the next tool, and from the last to the first                                             |
| <kbd>←</kbd>                       | Moves focus to the previous tool, and from the first to the last                                         |
| <kbd>Home</kbd>, <kbd>End</kbd>    | Moves focus to the first tool, to the last tool                                                          |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Activates the focused tool                                                                               |
| <kbd>↓</kbd>                       | On the trigger of a menu, opens the menu                                                                 |

Under `dir="rtl"`, <kbd>←</kbd> moves to the next tool and <kbd>→</kbd>
to the previous one. A key pressed with <kbd>Shift</kbd>,
<kbd>Ctrl</kbd>, <kbd>Alt</kbd> or <kbd>⌘</kbd> is left to the page, and
so are <kbd>↑</kbd> and <kbd>↓</kbd> on a tool that is not a menu
trigger.

## Accessibility

Accessibility (a11y) of the toolbar:

- **Role and name.** It has the role `toolbar` and `label` as its
  `aria-label`, and follows the
  [APG Toolbar pattern](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/).
  The separator is an `<hr>` with `aria-orientation="vertical"`.
- **One Tab stop.** One tool is in the Tab order, and the arrow keys
  reach the others: a toolbar of ten tools is one stop on the way
  through the page.
- **Disabled tools.** A disabled tool cannot be focused and is skipped.
  A tool in the loading state (`busy`) is exposed as `aria-disabled` and
  is still reached.
- **Focus management.** Focus does not fall out of the toolbar: when the
  focused tool is disabled, hidden or removed, focus moves to the
  nearest tool that can receive it.
- **Tooltips.** The label of an [IconButton](icon-button.md), or of a
  [ToggleButton](toggle-button.md) with `labelHidden`, shows in its
  tooltip as the arrow keys move to it.
- **Before hydration.** In server-rendered HTML, until the page's script
  runs, every tool is a Tab stop, as buttons in a row are.
- **Target size.** Each tool is at least 44 by 44 px on touch screens
  (`pointer: coarse`).

Automated tests cover the role and name, every keyboard interaction
above, focus when a tool is disabled, hidden or removed, and axe on
every state. Not tested with a screen reader.

[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- The toolbar is horizontal only: there is no vertical orientation.
- A disabled tool cannot be focused and is skipped, so a screen reader
  user who moves with the arrow keys does not find it.
- There are no named groups inside a toolbar, only separators.
- Tools are buttons and links. A text field, a segmented control or a
  radio group does not work inside a toolbar.
- Tools that do not fit wrap or scroll: there is no overflow menu.
- Right-to-left is tested for the arrow keys only. The library as a
  whole does not support right-to-left layouts yet.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Parts](../architecture.md#props-or-parts): it holds the app's own
content. `Toolbar` is a `<div role="toolbar">` and `ToolbarSeparator` an
`<hr>`. Ark UI has no toolbar: which tool Tab stops at, and where the
arrow keys move focus, is `roveFocus` of
`@lynstack/gom-core/roving-focus`, plain TypeScript on the DOM. A tool
is a `button` or an `a[href]` inside the row. `roveFocus` writes
`tabindex` on each tool, over one the app wrote, and restores each when
the toolbar unmounts. The recipe is `@lynstack/gom-core/toolbar`, and
the components `@lynstack/gom-react/toolbar`.

It is not a bar: it has no background, no border and no padding of its
own.

### Colors

The row has none. The line between two groups is a border in `border`,
which forced-colors mode renders.

### Measures

| What                                 | Measure                                       |
| ------------------------------------ | --------------------------------------------- |
| Between two tools                    | 4 px                                          |
| Between two lines of tools           | 4 px                                          |
| The line between two groups          | 1 px wide, 20 px tall, centered               |
| Between that line and a tool         | 8 px: the gap, and 4 px of its own            |
| Around the tools, with `scroll` only | 4 px, so that no tool's focus ring is clipped |

- The row is as tall as its tools, each centered vertically.
- It is never wider than its container: its tools wrap, or scroll.
- With `scroll`, no text of a tool wraps and no tool shrinks. The
  scrollbar is hidden by `scrollbar-width`, and by WebKit's own
  pseudo-element for a Safari before 18.2, which lacks that property.
- With `scroll`, the toolbar element has `tabindex="-1"`. Firefox makes
  every scrollable element a Tab stop, and the toolbar would be one
  before its tools: with it, Tab goes straight to a tool.
- `className` [adds only layout](../conventions.md#classes): a margin,
  a width, placement in a row.

### States

The row has none of its own: each tool has its
[states](../foundations/states.md). What the row does:

| Event                                                                 | What the row does                                                              |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| The page loads                                                        | Its first tool that is not disabled is the one Tab stop                        |
| A tool receives focus, by a key or by a click                         | That tool is the Tab stop                                                      |
| An arrow key, Home or End                                             | Focus moves, among the tools that are not disabled and are rendered            |
| The focused tool is disabled or removed                               | The next tool that can receive focus gets it, or else the previous one         |
| The Tab stop is disabled while focus is elsewhere                     | The first tool that can receive focus is the Tab stop. Focus stays where it is |
| A tool is added, or is no longer disabled                             | The arrow keys reach it. One that had focus last is the Tab stop again         |
| A style hides a tool: a class, or a width of the screen or of a panel | It is skipped, as a disabled tool is                                           |

### Text

`label`, the accessible name. The components ship no built-in text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in both themes and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `toolbar/formatting`,
  `toolbar/over-a-text`, `toolbar/scrolled` and `toolbar/of-two`;
- `toolbar/xs`, `toolbar/sm` and `toolbar/md`, the same tools in each
  size, with two lines between three groups;
- `toolbar/with-disabled`, whose second tool is disabled;
- `toolbar/wrapped` and `toolbar/scroll`, in a column 160 px wide;
- `toolbar/stacked-accents`, whose tools show text with Ấ, Ễ, ỗ and ự;
- `toolbar/with-menu`, whose second tool is the trigger of a menu.

The keyboard interactions are not a case: the contract test presses the
keys (`apps/site/browser/toolbar.test.ts`).

</Spec>

</Views>
