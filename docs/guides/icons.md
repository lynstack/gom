# Icons

Gốm has a set of icons of its own. Each is a component with a path of
its own, so your app loads only the icons it imports.

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { DownloadIcon } from "@lynstack/gom-react/icons/download";
import { IconButton } from "@lynstack/gom-react/icon-button";

export function Downloads() {
  return (
    <div className="flex items-center gap-2">
      <Button>
        <DownloadIcon className="shrink-0" />
        Download
      </Button>
      <IconButton label="Download">
        <DownloadIcon className="size-5" />
      </IconButton>
    </div>
  );
}
```

A component takes any `<svg>`, so an icon that the set lacks can be your
own, or come from another package: [Other icons](#other-icons).

## The set

<Icons of="@lynstack/gom-react">

| Icon                | Path                  | Shows                                                                         |
| ------------------- | --------------------- | ----------------------------------------------------------------------------- |
| `AlertIcon`         | `icons/alert`         | A ring with an exclamation mark: something is wrong.                          |
| `BoldIcon`          | `icons/bold`          | A letter B: bold text.                                                        |
| `CheckIcon`         | `icons/check`         | A check mark: done, or chosen.                                                |
| `ChevronDownIcon`   | `icons/chevron-down`  | An arrowhead down: more opens under it.                                       |
| `ChevronRightIcon`  | `icons/chevron-right` | An arrowhead to the right: more opens beside it, or on the next page.         |
| `ClockIcon`         | `icons/clock`         | The face of a clock: a time, or a time limit.                                 |
| `CodeIcon`          | `icons/code`          | Two angle brackets: code in a line of text.                                   |
| `CodeBlockIcon`     | `icons/code-block`    | Two angle brackets in a box: a block of code.                                 |
| `CopyIcon`          | `icons/copy`          | Two sheets, one over the other: copy.                                         |
| `DownloadIcon`      | `icons/download`      | An arrow that ends in a bowl: save to the device.                             |
| `EyeIcon`           | `icons/eye`           | An open eye: show, or view.                                                   |
| `EyeOffIcon`        | `icons/eye-off`       | An eye struck through: hide.                                                  |
| `FileIcon`          | `icons/file`          | A sheet with a folded corner and two lines: a file, or a document.            |
| `FlagIcon`          | `icons/flag`          | A flag on its pole: report.                                                   |
| `FlameIcon`         | `icons/flame`         | A flame: gone once it is read.                                                |
| `HeadingIcon`       | `icons/heading`       | A letter H: a heading.                                                        |
| `HelpIcon`          | `icons/help`          | A ring with a question mark: an explanation.                                  |
| `InboxIcon`         | `icons/inbox`         | An arrow over an open tray: what others send arrives here.                    |
| `IndentIcon`        | `icons/indent`        | Lines with an arrowhead that points at them: move in a level.                 |
| `InfoIcon`          | `icons/info`          | A ring with an i: more to know.                                               |
| `ItalicIcon`        | `icons/italic`        | A slanted letter I: italic text.                                              |
| `KeyboardHideIcon`  | `icons/keyboard-hide` | A keyboard over an arrowhead down: put the touch keyboard away.               |
| `LinkIcon`          | `icons/link`          | Two links of a chain: a link, or its address.                                 |
| `ListIcon`          | `icons/list`          | Three lines, each after a dot: a list.                                        |
| `ListOrderedIcon`   | `icons/list-ordered`  | Two lines, each after its number: a numbered list.                            |
| `ListTodoIcon`      | `icons/list-todo`     | A line that is checked and one that is not: a list of things to do.           |
| `LockIcon`          | `icons/lock`          | A closed lock: private, or encrypted.                                         |
| `MailIcon`          | `icons/mail`          | An envelope: an email.                                                        |
| `MarkdownIcon`      | `icons/markdown`      | The mark of Markdown, an M beside an arrow down: text as it is typed.         |
| `MenuIcon`          | `icons/menu`          | Three lines, the last one shorter: the menu of a page.                        |
| `MinusIcon`         | `icons/minus`         | A minus: take one away, or make less.                                         |
| `MonitorIcon`       | `icons/monitor`       | A screen on its foot: a computer, or the scheme of the system.                |
| `MoonIcon`          | `icons/moon`          | A crescent: the dark scheme.                                                  |
| `MoreIcon`          | `icons/more`          | Three dots in a row: more to do.                                              |
| `OutdentIcon`       | `icons/outdent`       | Lines with an arrowhead that points away: move out a level.                   |
| `PanelIcon`         | `icons/panel`         | A page with a column at its start: collapse or expand the sidebar.            |
| `PaperclipIcon`     | `icons/paperclip`     | A paper clip: attach.                                                         |
| `PlusIcon`          | `icons/plus`          | A plus: add, or make new.                                                     |
| `QrCodeIcon`        | `icons/qr-code`       | The corners of a QR code: show the code.                                      |
| `QuoteIcon`         | `icons/quote`         | Two quotation marks: a quotation.                                             |
| `RedoIcon`          | `icons/redo`          | An arrow that turns forward: make the change again.                           |
| `RefreshIcon`       | `icons/refresh`       | One arrow round: load again.                                                  |
| `RenewIcon`         | `icons/renew`         | Two arrows that follow each other round: renewed each time.                   |
| `SearchIcon`        | `icons/search`        | A magnifying glass: search.                                                   |
| `ShareIcon`         | `icons/share`         | An arrow that leaves a bowl: send to another app.                             |
| `SlidersIcon`       | `icons/sliders`       | Two sliders: settings.                                                        |
| `StrikethroughIcon` | `icons/strikethrough` | A letter S struck through: text struck through.                               |
| `SunIcon`           | `icons/sun`           | A sun: the light scheme.                                                      |
| `TableIcon`         | `icons/table`         | A grid under its header: a table.                                             |
| `TransferIcon`      | `icons/transfer`      | Two arrows, one each way: something sent straight from one device to another. |
| `TrashIcon`         | `icons/trash`         | A jar with a lid: delete.                                                     |
| `UndoIcon`          | `icons/undo`          | An arrow that turns back: undo the last change.                               |
| `UnlinkIcon`        | `icons/unlink`        | A chain that has come apart: a link taken away.                               |
| `UploadIcon`        | `icons/upload`        | An arrow that rises from a bowl: send from the device.                        |
| `XIcon`             | `icons/x`             | A cross: close, or take away.                                                 |

</Icons>

## Props

Every icon takes the same props, and only these.

<Props of="IconProps">

| Prop        | Type                          | Default | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`                      | —       | Classes for its size and its place: `size-5` for 20 px, a margin. When omitted, the icon is 16 px. It takes the color of the text around it.                                                              |
| `id`        | `string`                      | —       | The `id` of the `<svg>`. When omitted, it has none.                                                                                                                                                       |
| `ref`       | `Ref<SVGSVGElement>`          | —       | A ref to the `<svg>`.                                                                                                                                                                                     |
| `data-*`    | `boolean \| number \| string` | —       | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

## Sizes

An icon is 16 px. A component does not size it: for another size, give
it a class. `size-3.5` is
14 px, `size-4` is 16 px, `size-5` is 20 px and `size-6` is 24 px. These
sizes fit each component.

| Where                                    | Icon size                                                          |
| ---------------------------------------- | ------------------------------------------------------------------ |
| `Button`, beside its text                | 14 px in `xs`, 16 px in the other sizes                            |
| `IconButton`                             | 14 px in `xs`, 16 px in `sm` and `compact`, 20 px in `md` and `lg` |
| `ToggleButton`, `icon` beside its label  | 14 px in `xs`, 16 px in the other sizes                            |
| `ToggleButton` with `labelHidden`        | 14 px in `xs`, 16 px in `sm` and `compact`, 20 px in `md`          |
| `SplitButton`, beside its text           | 16 px                                                              |
| `SegmentedControl`, an option's `icon`   | 16 px                                                              |
| `CommandPalette`, an item's `icon`       | 16 px                                                              |
| `Select`, `Combobox`, an option's `icon` | 16 px                                                              |
| `Tab`, beside its text                   | 16 px                                                              |
| `Banner`, `icon`                         | 20 px                                                              |
| `StatusScreen`, `icon`                   | 24 px                                                              |

Beside text, add `shrink-0` so that a long label does not squeeze the
icon.

## Color

An icon takes the color of the text around it, in every variant, state
and theme, and in forced colors.

## Accessibility

An icon is decoration when text beside it, or the component's `label`,
says the same thing. Every icon of the set is hidden from screen readers
(`aria-hidden="true"`), and takes no name.

- **Beside text** (`Button`, `SplitButton`, `Tab`, `MenuItem`, an option
  of a `SegmentedControl`, a `Select` or a `Combobox`, the `icon` of a
  `ToggleButton`): the text says what the icon shows.
- **Alone** (`IconButton`, a `ToggleButton` with `labelHidden`): the
  required `label` names the button and shows in a tooltip.
- **`Banner` and `StatusScreen`** hide their `icon` for you: the text of
  the component says what it shows.

Do not rely on an icon alone to carry meaning that no text states.

## Other icons

An icon of your own, or of another package, goes wherever one of the set
does. Draw it with `currentColor`, hide it with `aria-hidden="true"`, and
give it a size class:
`<Download aria-hidden="true" className="size-4 shrink-0" />`.

To stand beside the set, draw it as the set is drawn:

- on a grid of 24 by 24, with 2 px left free at each edge;
- with one line, 2 wide, with round ends and round corners, and no fill;
- with a gap of about a line between two lines, so that they stay apart
  at 14 px;
- a circle 20 wide, a square about 18, and a sheet or a screen 20 by 16, which
  the eye reads as one size;
- **what holds something is shaped like a jar**: its upper corners have a
  radius of 2, and its lower corners one of 5. It is what sets these icons
  apart: see `lock`, `mail`, `trash` and `share`.

Lucide and Tabler draw on the same grid with the same line, so an icon of
theirs stands beside these with no change.

## Limitations

- One weight and one style: no filled icons.
- An icon is drawn once, for every size. Below 14 px its lines blur.
- There is no component that takes the name of an icon as a string: it
  would load the whole set.
- `Toast` shows the mark of its variant and takes no icon of your own.
