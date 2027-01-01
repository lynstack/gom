# Menu

A menu is a short list anchored to the button that opened it: actions,
or options of which one is selected. The user picks an item and the
menu closes. The page behind stays usable. It is also known as a
dropdown menu.

<Import of="menu">

```tsx
import {
  ContextMenu,
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuItem,
  MenuLinkItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
} from "@lynstack/gom-react/menu";
```

</Import>

<Views>

<Guide>

<Example name="menu/actions">

```tsx
"use client";

import { Menu, MenuItem, MenuSeparator } from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

function rename(): void {
  // Your app asks for the voice's new name here.
}

function duplicate(): void {
  // Your app duplicates the voice here.
}

function download(): void {
  // Your app downloads the voice's recording here, once there is one.
}

function remove(): void {
  // Your app deletes the voice here, after a confirmation.
}

/** The actions on a voice: one that is disabled, and one that deletes. */
function MenuActions(): ReactNode {
  return (
    <Menu trigger={<Button variant="outline">Options</Button>}>
      <MenuItem onSelect={rename}>Rename</MenuItem>
      <MenuItem onSelect={duplicate}>Duplicate</MenuItem>
      <MenuItem disabled onSelect={download}>
        Download
      </MenuItem>
      <MenuSeparator />
      <MenuItem onSelect={remove} variant="destructive">
        Delete the voice
      </MenuItem>
    </Menu>
  );
}

export { MenuActions };
```

</Example>

## Anatomy

A menu has eight parts. You write its items, its groups and its
separators, and `Menu` renders the list that contains them. The menu
below is rendered inline: a real one is positioned next to its trigger.

<Anatomy of="menu" example="menu/choices">

| Part             | From                                    | Element               | Description                                                                                              |
| ---------------- | --------------------------------------- | --------------------- | -------------------------------------------------------------------------------------------------------- |
| `positioner`     |                                         | `div`                 | Places the list next to its trigger, on the side that has room.                                          |
| `content`        | `<Menu>`                                | `div role="menu"`     | The list. It receives focus when the menu opens, and scrolls when it is taller than the space available. |
| `itemGroupLabel` | `<MenuGroup>`                           | `div`                 | The label of a group of items, from its `label`.                                                         |
| `item`           | `<MenuItem>`                            | `div role="menuitem"` | An action, an option, or the item that opens a submenu.                                                  |
| `itemIndicator`  | `<MenuRadioItem>`, `<MenuCheckboxItem>` | `div`                 | The check mark at the end of the selected option, or of an item that is checked.                         |
| `indicator`      | `<MenuSub>`                             | `svg`                 | The arrow at the end of an item that opens a submenu.                                                    |
| `shortcut`       | `<MenuItem>`                            | `span`                | The keys at the end of an item, from its `shortcut`.                                                     |
| `separator`      | `<MenuSeparator>`                       | `hr`                  | The line between two sets of items.                                                                      |

```tsx
<Menu trigger={…}>
  <MenuGroup label="…">
    <MenuItem>…</MenuItem>
  </MenuGroup>
  <MenuRadioGroup label="…">
    <MenuRadioItem>…</MenuRadioItem>
  </MenuRadioGroup>
  <MenuSeparator />
  <MenuCheckboxItem checked={…} onCheckedChange={…}>…</MenuCheckboxItem>
  <MenuLinkItem href="…">…</MenuLinkItem>
  <MenuSub label="…">…</MenuSub>
</Menu>
```

</Anatomy>

## Usage

```tsx
import { Button } from "@lynstack/gom-react/button";
import { Menu, MenuItem, MenuSeparator } from "@lynstack/gom-react/menu";

interface VoiceOptionsProps {
  onRename: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

export function VoiceOptions(props: VoiceOptionsProps) {
  return (
    <Menu trigger={<Button>Options</Button>}>
      <MenuItem onSelect={props.onRename}>Rename</MenuItem>
      <MenuItem onSelect={props.onDuplicate}>Duplicate</MenuItem>
      <MenuSeparator />
      <MenuItem onSelect={props.onDelete} variant="destructive">
        Delete the voice
      </MenuItem>
    </Menu>
  );
}
```

- The trigger is your own [Button](button.md), passed as `trigger`. Do
  not give it an `id`: the menu sets its own on it. A `trigger` that is
  a Fragment, or a component of yours that does not spread the props it
  receives on its button, leaves the menu without a trigger: the menu
  warns about it in development.
- A menu is uncontrolled: it opens from its trigger and closes itself,
  so it takes no `open`. To know when it opens, to load the items or to
  highlight the row the menu belongs to, pass `onOpenChange`. It cannot
  keep the menu open.
- The list is as wide as its longest item, with a minimum of 176 px and
  a maximum of 320 px. `className` can give it a width between the two
  (`w-56`). If you need a wider list, put the classes of `menuRecipe`
  on your own elements, or on Ark UI's parts
  ([Styling](../guides/styling.md#on-ark-uis-parts)).
- An item takes `onSelect`, which is called when the user selects it.
  The menu then closes.
- For something that is on or off, use a `MenuCheckboxItem`
  ([Toggles](#toggles)), and for a page, a `MenuLinkItem`
  ([Links](#links)).
- `shortcut` shows the keys that do the same as the item without the
  menu: `["⌘", "D"]`. Your app listens for them: the menu only shows
  them.
- The text of the trigger is also the menu's accessible name. A trigger
  that shows only an icon is an [IconButton](icon-button.md), whose
  `label` is the menu's accessible name.
- Menu ships no built-in text: every visible or announced string is a
  prop or your own content, so localization (i18n) stays in your app.

- For a menu that opens where the user right-clicks, use `ContextMenu`
  ([At a point](#at-a-point)). It takes the same items.
- While an option of the menu holds, such as the heading level of the
  text, give the trigger `variant="active"`
  ([Button](button.md#variants)).

### When to use

- For the actions on an item of a list, behind a "more options" button
  at the end of its row.
- For a few secondary actions that do not each need a button.
- For one option among several, when the options do not need to stay
  visible: a language, a sort order.

### When not to use

- For one action, use a [Button](button.md): a menu hides it one click
  further away.
- For a few options the user should see without opening anything, use
  a [RadioGroup](radio-group.md), or a
  [SegmentedControl](segmented-control.md) for a few short ones.
- For a form field whose value is one of a list, with a label, an
  error and a value that the form submits, use a
  [Select](select.md). A `MenuRadioGroup` is for an option behind a
  button of a toolbar or a header, which applies at once.
- For every command of the app, found by typing, use a
  [CommandPalette](command-palette.md).
- For any other content next to a button, a note or a field, use a
  [Popover](popover.md). A menu contains only items.
- For a question, or a form that must block the page, use a
  [Dialog](dialog.md) or a [Sheet](sheet.md).
- For the navigation of an app, use a [Sidebar](sidebar.md), and for that
  of a site, links in a `<nav>`.

### Do and don't

<Rules>

<Do example="menu/actions">

**Do** put the action that deletes last, after a separator, with
`variant="destructive"`.

</Do>

<Dont example="menu/one-item">

**Don't** hide a single action in a menu. Show it as a button, one
click away.

</Dont>

</Rules>

## Examples

### Actions

A `MenuItem` is an action, as in the menu at the top of this page. The
one that deletes has `variant="destructive"`, with a `MenuSeparator`
between it and the others. An action that is not available yet is
`disabled`: it cannot be clicked, and the arrow keys skip it.

### Choices

A `MenuRadioGroup` contains options of which one is selected, with or
without a label. The group is controlled: your app keeps the selected
value in `value`, and sets it in `onValueChange`. The selected option
has a check mark at its end. Here the trigger shows the selected
language.

<Example name="menu/choices">

```tsx
"use client";

import {
  Menu,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
} from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** The name of each language, in that language. */
const LANGUAGES: Readonly<Record<string, ReactNode>> = {
  en: "English",
  vi: <span lang="vi">Tiếng Việt</span>,
};

/** Controlled options, in two groups: the trigger shows the selected language. */
function MenuChoices(): ReactNode {
  const [language, setLanguage] = useState("en");
  const [scheme, setScheme] = useState("light");
  return (
    <Menu trigger={<Button variant="outline">{LANGUAGES[language]}</Button>}>
      <MenuRadioGroup
        label="Language"
        onValueChange={setLanguage}
        value={language}
      >
        <MenuRadioItem value="en">{LANGUAGES["en"]}</MenuRadioItem>
        <MenuRadioItem value="vi">{LANGUAGES["vi"]}</MenuRadioItem>
      </MenuRadioGroup>
      <MenuSeparator />
      <MenuRadioGroup
        label="Appearance"
        onValueChange={setScheme}
        value={scheme}
      >
        <MenuRadioItem value="light">Light</MenuRadioItem>
        <MenuRadioItem value="dark">Dark</MenuRadioItem>
        <MenuRadioItem value="system">System</MenuRadioItem>
      </MenuRadioGroup>
    </Menu>
  );
}

export { MenuChoices };
```

</Example>

### Toggles

A `MenuCheckboxItem` is checked or not, each on its own. The menu stays
open when the user toggles one, so that they can toggle several.

<Example name="menu/toggles">

```tsx
"use client";

import { Menu, MenuCheckboxItem } from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** Items that are checked or not, each on its own: the menu stays open, so the user can toggle several. */
function MenuToggles(): ReactNode {
  const [grid, setGrid] = useState(true);
  const [rulers, setRulers] = useState(false);
  const [notes, setNotes] = useState(true);
  return (
    <Menu trigger={<Button variant="outline">View</Button>}>
      <MenuCheckboxItem
        checked={grid}
        onCheckedChange={setGrid}
        shortcut={["⌘", "G"]}
      >
        Grid
      </MenuCheckboxItem>
      <MenuCheckboxItem
        checked={rulers}
        onCheckedChange={setRulers}
        shortcut={["⌘", "R"]}
      >
        Rulers
      </MenuCheckboxItem>
      <MenuCheckboxItem checked={notes} onCheckedChange={setNotes}>
        Notes
      </MenuCheckboxItem>
    </Menu>
  );
}

export { MenuToggles };
```

</Example>

### Links

A `MenuLinkItem` leads to a page. It is an `<a>`, so the browser can open
it in a new tab. With the router of your app, pass `onFollow`: it is
called with the `href` in place of loading the page. A press with
<kbd>Ctrl</kbd>, <kbd>Cmd</kbd>, <kbd>Shift</kbd> or <kbd>Alt</kbd>
stays the browser's.

<Example name="menu/links">

```tsx
"use client";

import {
  Menu,
  MenuItem,
  MenuLinkItem,
  MenuSeparator,
} from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

function duplicate(): void {
  // Your app duplicates the drawing here.
}

/** Items that lead to a page, beside one that does something: a link opens in a new tab as any other. */
function MenuLinks(): ReactNode {
  return (
    <Menu trigger={<Button variant="outline">Drawing</Button>}>
      <MenuItem onSelect={duplicate} shortcut={["⌘", "D"]}>
        Duplicate
      </MenuItem>
      <MenuSeparator />
      <MenuLinkItem href="#history">Version history</MenuLinkItem>
      <MenuLinkItem href="#help">Help</MenuLinkItem>
    </Menu>
  );
}

export { MenuLinks };
```

</Example>

### A submenu

A `MenuSub` is an item that opens a submenu next to it. Its `label` is
the label of that item, and its children are the same components a
menu takes.

<Example name="menu/with-more">

```tsx
"use client";

import {
  Menu,
  MenuItem,
  MenuSeparator,
  MenuSub,
} from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

function rename(): void {
  // Your app asks for the voice's new name here.
}

function duplicate(): void {
  // Your app duplicates the voice here.
}

function moveToMine(): void {
  // Your app moves the voice to the user's own folder here.
}

function moveToShared(): void {
  // Your app moves the voice to the shared folder here.
}

function moveToArchive(): void {
  // Your app moves the voice to the archive here.
}

function remove(): void {
  // Your app deletes the voice here, after a confirmation.
}

/** An item that opens a submenu next to it: the folders a voice can be moved to. */
function MenuWithMore(): ReactNode {
  return (
    <Menu trigger={<Button variant="outline">Tâm’s voice</Button>}>
      <MenuItem onSelect={rename}>Rename</MenuItem>
      <MenuItem onSelect={duplicate}>Duplicate</MenuItem>
      <MenuSub label="Move to folder">
        <MenuItem onSelect={moveToMine}>My voices</MenuItem>
        <MenuItem onSelect={moveToShared}>Shared</MenuItem>
        <MenuItem onSelect={moveToArchive}>Archive</MenuItem>
      </MenuSub>
      <MenuSeparator />
      <MenuItem onSelect={remove} variant="destructive">
        Delete the voice
      </MenuItem>
    </Menu>
  );
}

export { MenuWithMore };
```

</Example>

### Aligned to the end

With `align="end"` the end edge of the list aligns with the end edge of
the trigger, for a menu that opens from the end of a row. A trigger
that shows only an icon is an [IconButton](icon-button.md): its `label`
is the menu's accessible name, and shows in a tooltip until the menu
opens.

<Example name="menu/at-the-end">

```tsx
"use client";

import { Menu, MenuItem, MenuSeparator } from "@lynstack/gom-react/menu";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";

function rename(): void {
  // Your app asks for the voice's new name here.
}

function duplicate(): void {
  // Your app duplicates the voice here.
}

function download(): void {
  // Your app downloads the voice's recording here, once there is one.
}

function remove(): void {
  // Your app deletes the voice here, after a confirmation.
}

/** Three dots: your own icon for more options. */
function moreIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <circle cx="4.5" cy="10" r="1.5" />
      <circle cx="10" cy="10" r="1.5" />
      <circle cx="15.5" cy="10" r="1.5" />
    </svg>
  );
}

/** A menu at the end of a row. Its trigger shows only an icon, so it is an IconButton, whose label is the menu's accessible name, and the list aligns with the end edge of the trigger. */
function MenuAtTheEnd(): ReactNode {
  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-3 rounded-2xl border border-border bg-card py-2 ps-4 pe-2 text-sm font-medium text-card-foreground">
      Lan’s voice
      <Menu
        align="end"
        trigger={<IconButton label="More options">{moreIcon()}</IconButton>}
      >
        <MenuItem onSelect={rename}>Rename</MenuItem>
        <MenuItem onSelect={duplicate}>Duplicate</MenuItem>
        <MenuItem disabled onSelect={download}>
          Download
        </MenuItem>
        <MenuSeparator />
        <MenuItem onSelect={remove} variant="destructive">
          Delete the voice
        </MenuItem>
      </Menu>
    </div>
  );
}

export { MenuAtTheEnd };
```

</Example>

### At a point

`ContextMenu` is a menu with no button: it opens at a point of the
viewport, on a right click, a long press or the menu key. Your app hears
the `contextmenu` event, calls its `preventDefault()` so that the
browser's own menu stays away, and sets `point`. It is hidden until the
user tries it, so offer the same items from a button as well.

It has no trigger to return to: when it closes, focus goes back to the
element that had it, or to the one that `finalFocus` returns.

<Example name="menu/at-a-point">

```tsx
"use client";

import {
  ContextMenu,
  Menu,
  MenuItem,
  MenuSeparator,
} from "@lynstack/gom-react/menu";
import type { MouseEvent, ReactNode } from "react";
import { IconButton } from "@lynstack/gom-react/icon-button";
import { useState } from "react";

function rename(): void {
  // Your app asks for the voice's new name here.
}

function duplicate(): void {
  // Your app duplicates the voice here.
}

function remove(): void {
  // Your app deletes the voice here, after a confirmation.
}

/** The items of the voice, the same from its button and at a point. */
function items(): ReactNode {
  return (
    <>
      <MenuItem onSelect={rename}>Rename</MenuItem>
      <MenuItem onSelect={duplicate}>Duplicate</MenuItem>
      <MenuSeparator />
      <MenuItem onSelect={remove} variant="destructive">
        Delete the voice
      </MenuItem>
    </>
  );
}

/** Three dots, the icon of "more", 16 px. */
function dots(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="currentColor"
      viewBox="0 0 16 16"
    >
      <path d="M2 8a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm5 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm5 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0Z" />
    </svg>
  );
}

/** The button of the row, which opens the same items: a right click is never the only way. */
function button(): ReactNode {
  const trigger = (
    <IconButton label="Options of Tâm’s voice" size="sm">
      {dots()}
    </IconButton>
  );
  return (
    <Menu align="end" trigger={trigger}>
      {items()}
    </Menu>
  );
}

/** A row whose items open where the user right-clicks it, and from its button. */
function MenuAtAPoint(): ReactNode {
  const [point, setPoint] = useState<DOMPoint>();
  return (
    <div
      className="flex w-full max-w-72 items-center justify-between rounded-lg border border-border py-2 ps-4 pe-2 text-sm"
      onContextMenu={(event: MouseEvent) => {
        event.preventDefault();
        setPoint(new DOMPoint(event.clientX, event.clientY));
      }}
    >
      Tâm’s voice
      {button()}
      <ContextMenu
        label="Tâm’s voice"
        onClose={() => {
          setPoint(undefined);
        }}
        point={point}
      >
        {items()}
      </ContextMenu>
    </div>
  );
}

export { MenuAtAPoint };
```

</Example>

### A long menu

A list is never taller than the space the viewport leaves it. Past
that, it scrolls.

<Example name="menu/long">

```tsx
"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** Enough voices for a list taller than any viewport. */
const VOICES = 30;

function read(): void {
  // Your app reads with the selected voice here.
}

/** The item of each voice, by its number. */
function voices(): ReactNode {
  return Array.from({ length: VOICES }, (_voice: unknown, at: number) => (
    <MenuItem key={at} onSelect={read}>
      Voice {at + 1}
    </MenuItem>
  ));
}

/** A menu taller than the space available: it ends inside the viewport, and scrolls. */
function MenuLong(): ReactNode {
  return (
    <Menu trigger={<Button variant="outline">Choose a voice</Button>}>
      {voices()}
    </Menu>
  );
}

export { MenuLong };
```

</Example>

### Groups with labels

A `MenuGroup` puts items under a label, which is also the group's
accessible name. Put a `MenuSeparator` between two groups.

<Example name="menu/groups">

```tsx
"use client";

import {
  Menu,
  MenuGroup,
  MenuItem,
  MenuSeparator,
} from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

function rename(): void {
  // Your app asks for the voice's new name here.
}

function duplicate(): void {
  // Your app duplicates the voice here.
}

function download(): void {
  // Your app downloads the voice's recording here.
}

function share(): void {
  // Your app creates a link to the voice's recording here.
}

/** Items in two groups, each under its label, with a separator between them. */
function MenuGroups(): ReactNode {
  return (
    <Menu trigger={<Button variant="outline">Options</Button>}>
      <MenuGroup label="Voice">
        <MenuItem onSelect={rename}>Rename</MenuItem>
        <MenuItem onSelect={duplicate}>Duplicate</MenuItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuGroup label="File">
        <MenuItem onSelect={download}>Download</MenuItem>
        <MenuItem onSelect={share}>Share</MenuItem>
      </MenuGroup>
    </Menu>
  );
}

export { MenuGroups };
```

</Example>

## Props

### Props of Menu

<Props of="MenuProps">

| Prop           | Type                          | Default   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -------------- | ----------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `trigger`      | `Readonly<ReactElement>`      | Required  | The button that opens the menu: a `Button`, or an `IconButton` for a button that shows only an icon. The menu sets `aria-haspopup="menu"`, `aria-expanded` and `aria-controls` on it, and its text, or its `label`, is the menu's accessible name. Do not give it an `id`: the menu sets its own. Pass one element, or a component that spreads the props it receives on its button: the menu warns in development when it cannot find its trigger. |
| `align`        | `"end" \| "start"`            | `"start"` | The edge of the trigger that the menu aligns with. In left-to-right text, `start` is the left edge and `end` the right edge.                                                                                                                                                                                                                                                                                                                        |
| `finalFocus`   | `() => HTMLElement \| null`   | —         | Returns the element that receives focus after the user selects an item, such as the text the selection applies to. Focus returns to the trigger when it is omitted, when it returns `null`, and when the menu closes with no selection.                                                                                                                                                                                                             |
| `onOpenChange` | `(open: boolean) => void`     | —         | Called with `true` when the menu opens and with `false` when it closes, so that your app can load the items or highlight the row the menu belongs to. The menu is uncontrolled: it opens and closes itself, and takes no `open`.                                                                                                                                                                                                                    |
| `children`     | `ReactNode`                   | Required  | The items, groups and separators of the menu.                                                                                                                                                                                                                                                                                                                                                                                                       |
| `className`    | `string`                      | —         | Classes for layout only, on the list: a width (`w-56`) between its minimum of 176 px and its maximum of 320 px.                                                                                                                                                                                                                                                                                                                                     |
| `id`           | `string`                      | —         | The `id` of the list. When omitted, the menu generates one. The trigger's `aria-controls` points at the list either way.                                                                                                                                                                                                                                                                                                                            |
| `ref`          | `Ref<HTMLDivElement>`         | —         | A ref to the list, a `<div>`. It is `null` while the menu is closed.                                                                                                                                                                                                                                                                                                                                                                                |
| `data-*`       | `boolean \| number \| string` | —         | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                                                                                                                                                                                                           |

</Props>

### Props of ContextMenu

<Props of="ContextMenuProps">

| Prop         | Type                                                      | Default  | Description                                                                                                                                                                                                                                                            |
| ------------ | --------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `point`      | `Pick<DOMPointReadOnly, "x" \| "y"> \| null \| undefined` | Required | Where the menu is open, in px from the top left corner of the viewport, as `clientX` and `clientY` of a `contextmenu` event give it, or `null` or `undefined` while it is closed. The menu is controlled: it renders what this says, and has no state of its own.      |
| `onClose`    | `() => void`                                              | Required | Called when the user closes the menu, by selecting an item, with Escape or with a click outside it. Take `point` away from it.                                                                                                                                         |
| `label`      | `string`                                                  | Required | The accessible name of the menu: what its items act on. It is not shown.                                                                                                                                                                                               |
| `finalFocus` | `() => HTMLElement \| null`                               | —        | Returns the element that receives focus when the menu closes, such as the text its items apply to. When it is omitted or returns `null`, focus returns to the element that had it when the menu opened. After a click on another focusable element, focus stays there. |
| `children`   | `ReactNode`                                               | Required | The items, groups and separators of the menu: the same components a Menu takes.                                                                                                                                                                                        |
| `className`  | `string`                                                  | —        | Classes for layout only, on the list: a width (`w-56`) between its minimum of 176 px and its maximum of 320 px.                                                                                                                                                        |
| `id`         | `string`                                                  | —        | The `id` of the list. When omitted, the menu generates one.                                                                                                                                                                                                            |
| `ref`        | `Ref<HTMLDivElement>`                                     | —        | A ref to the list, a `<div>`. It is `null` while the menu is closed.                                                                                                                                                                                                   |
| `data-*`     | `boolean \| number \| string`                             | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                              |

</Props>

### Props of MenuItem

<Props of="MenuItemProps">

| Prop        | Type                          | Default     | Description                                                                                                                                                                                                                          |
| ----------- | ----------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `children`  | `ReactNode`                   | Required    | The label of the item, optionally with your own icon before the text.                                                                                                                                                                |
| `onSelect`  | `() => void`                  | Required    | Called when the user selects the item, with a click, Enter or Space. The menu then closes.                                                                                                                                           |
| `variant`   | `"neutral" \| "destructive"`  | `"neutral"` | The meaning of the item: `destructive` for an action that deletes.                                                                                                                                                                   |
| `shortcut`  | `readonly string[]`           | —           | The keys that do the same without the menu, each as it is printed on the keyboard: `["⌘", "D"]`. They are shown at the end of the item, except on a touch screen, and a screen reader does not read them. Your app listens for them. |
| `disabled`  | `boolean`                     | `false`     | Disables the item, for an action that is not available yet. It cannot be clicked, and the arrow keys skip it.                                                                                                                        |
| `className` | `string`                      | —           | Classes for layout only.                                                                                                                                                                                                             |
| `ref`       | `Ref<HTMLDivElement>`         | —           | A ref to the item, a `<div>`. It is `null` while the menu is closed. An item takes no `id`: Ark UI sets its own, and finds the item by it.                                                                                           |
| `data-*`    | `boolean \| number \| string` | —           | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                            |

</Props>

### Props of MenuCheckboxItem

<Props of="MenuCheckboxItemProps">

| Prop              | Type                          | Default  | Description                                                                                                                                                                                                                          |
| ----------------- | ----------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `children`        | `ReactNode`                   | Required | The label of the item, optionally with your own icon before the text.                                                                                                                                                                |
| `checked`         | `boolean`                     | Required | Whether it is checked. The item is controlled: it shows this value.                                                                                                                                                                  |
| `onCheckedChange` | `(checked: boolean) => void`  | Required | Called with the new state when the user toggles the item, with a click, Enter or Space, so that your app updates `checked`. The menu stays open, for the next one.                                                                   |
| `shortcut`        | `readonly string[]`           | —        | The keys that do the same without the menu, each as it is printed on the keyboard: `["⌘", "G"]`. They are shown at the end of the item, except on a touch screen, and a screen reader does not read them. Your app listens for them. |
| `disabled`        | `boolean`                     | `false`  | Disables the item. It cannot be clicked, and the arrow keys skip it.                                                                                                                                                                 |
| `className`       | `string`                      | —        | Classes for layout only.                                                                                                                                                                                                             |
| `ref`             | `Ref<HTMLDivElement>`         | —        | A ref to the item, a `<div>`. It is `null` while the menu is closed. An item takes no `id`: Ark UI sets its own, and finds the item by it.                                                                                           |
| `data-*`          | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                            |

</Props>

### Props of MenuLinkItem

<Props of="MenuLinkItemProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                                                          |
| ----------- | ----------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `children`  | `ReactNode`                   | Required | The label of the item, optionally with your own icon before the text.                                                                                                                                                                |
| `href`      | `string`                      | Required | The address of the page.                                                                                                                                                                                                             |
| `onFollow`  | `(href: string) => void`      | —        | Called with `href` in place of loading the page, for the router of your app. A press with Ctrl, Cmd, Shift or Alt stays the browser's.                                                                                               |
| `shortcut`  | `readonly string[]`           | —        | The keys that do the same without the menu, each as it is printed on the keyboard: `["G", "H"]`. They are shown at the end of the item, except on a touch screen, and a screen reader does not read them. Your app listens for them. |
| `className` | `string`                      | —        | Classes for layout only.                                                                                                                                                                                                             |
| `ref`       | `Ref<HTMLAnchorElement>`      | —        | A ref to the link, an `<a>`. It is `null` while the menu is closed. An item takes no `id`: Ark UI sets its own, and finds the item by it.                                                                                            |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                            |

</Props>

### Props of MenuGroup

<Props of="MenuGroupProps">

| Prop       | Type                          | Default  | Description                                                                                                                                                                                               |
| ---------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`    | `ReactNode`                   | Required | The label of the group, rendered above its items. It is the group's accessible name.                                                                                                                      |
| `children` | `ReactNode`                   | Required | The items of the group.                                                                                                                                                                                   |
| `id`       | `string`                      | —        | The `id` of the group. When omitted, the group generates one. Its label names it either way.                                                                                                              |
| `ref`      | `Ref<HTMLDivElement>`         | —        | A ref to the group, a `<div>`. It is `null` while the menu is closed.                                                                                                                                     |
| `data-*`   | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

### Props of MenuRadioGroup

<Props of="MenuRadioGroupProps">

| Prop            | Type                          | Default  | Description                                                                                                                                                                                               |
| --------------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`         | `string`                      | Required | The `value` of the selected option. The group is controlled.                                                                                                                                              |
| `onValueChange` | `(value: string) => void`     | Required | Called with the `value` of the option the user selects. Set `value` from it. The menu then closes.                                                                                                        |
| `label`         | `ReactNode`                   | —        | The label of the group, rendered above its options. It is the group's accessible name. When omitted, the group has no label and no accessible name.                                                       |
| `children`      | `ReactNode`                   | Required | The `MenuRadioItem`s of the group.                                                                                                                                                                        |
| `id`            | `string`                      | —        | The `id` of the group. When omitted, the group generates one. Its label names it either way.                                                                                                              |
| `ref`           | `Ref<HTMLDivElement>`         | —        | A ref to the group, a `<div>`. It is `null` while the menu is closed.                                                                                                                                     |
| `data-*`        | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

### Props of MenuRadioItem

<Props of="MenuRadioItemProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`     | `string`                      | Required | The `value` of its group while this option is selected.                                                                                                                                                   |
| `children`  | `ReactNode`                   | Required | The label of the option, optionally with your own icon before the text.                                                                                                                                   |
| `disabled`  | `boolean`                     | `false`  | Disables the option. It cannot be clicked, and the arrow keys skip it.                                                                                                                                    |
| `className` | `string`                      | —        | Classes for layout only.                                                                                                                                                                                  |
| `ref`       | `Ref<HTMLDivElement>`         | —        | A ref to the item, a `<div>`. It is `null` while the menu is closed. An item takes no `id`: Ark UI sets its own, and finds the item by it.                                                                |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

### Props of MenuSub

<Props of="MenuSubProps">

| Prop       | Type                          | Default  | Description                                                                                                                                                                                               |
| ---------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`    | `ReactNode`                   | Required | The label of the item that opens the submenu.                                                                                                                                                             |
| `children` | `ReactNode`                   | Required | The items of the submenu: the same components a Menu takes.                                                                                                                                               |
| `id`       | `string`                      | —        | The `id` of the item that opens the submenu. When omitted, the item generates one. The submenu's accessible name is that item either way.                                                                 |
| `ref`      | `Ref<HTMLDivElement>`         | —        | A ref to the item that opens the submenu, a `<div>`. It is `null` while the menu is closed.                                                                                                               |
| `data-*`   | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

`MenuSeparator` takes only `ref`, `id` and the `data-*` attributes.

`ref`, `id` and the `data-*` attributes are for your app's own use,
such as a test id or a measurement. On `Menu` they go to the list, and
on `MenuSub` to the item that opens the submenu. Each element is in the
DOM only while the menu is open. An attribute that a part sets itself,
such as `data-part` or `data-state`, keeps the part's value. A
`MenuItem`, a `MenuCheckboxItem`, a `MenuLinkItem` and a `MenuRadioItem`
take no `id`: Ark UI sets its own on each item, and finds the item by it.

Two `MenuRadioGroup`s of one menu can each contain an option with the
same `value`: each group reports only its own selection.

The parts take no other prop. No hook and no part of Ark UI is
exported.

`menuRecipe`, exported from the same entry, takes the `variant` of an
item and `classNames`, and returns the classes of each part of a menu.

## Keyboard interactions

On the trigger:

| Key                                | Action                                            |
| ---------------------------------- | ------------------------------------------------- |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Opens the menu and moves focus to its first item. |
| <kbd>Down arrow</kbd>              | Opens the menu and moves focus to its first item. |
| <kbd>Up arrow</kbd>                | Opens the menu and moves focus to its last item.  |

In the menu:

| Key                                | Action                                                                                                                                         |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| <kbd>Down arrow</kbd>              | Moves focus to the next item. Stops at the last one.                                                                                           |
| <kbd>Up arrow</kbd>                | Moves focus to the previous item. Stops at the first one.                                                                                      |
| <kbd>Home</kbd>, <kbd>End</kbd>    | Moves focus to the first item, or the last.                                                                                                    |
| A letter                           | Moves focus to the next item whose label starts with it. An option is matched by its label, not by its `value`.                                |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Activates the item, selects the option or follows the link, and closes the menu. On a `MenuCheckboxItem`: toggles it, and the menu stays open. |
| <kbd>Right arrow</kbd>             | On an item that opens a submenu: opens it and moves focus to its first item. Enter and Space do the same.                                      |
| <kbd>Left arrow</kbd>              | In a submenu: closes it and returns focus to the item that opened it.                                                                          |
| <kbd>Escape</kbd>                  | Closes the menu, with every open submenu, and returns focus to the trigger.                                                                    |
| <kbd>Tab</kbd>                     | Does nothing: focus stays in the menu until it closes.                                                                                         |

The arrow keys skip a disabled item.

## Accessibility

Accessibility (a11y) of the menu:

- **Pattern.** It follows the APG
  [Menu Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/),
  with the roles of the
  [Menu and Menubar pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/).
  Three behaviors differ from the pattern's notes, as Ark UI has them:
  the arrow keys skip a disabled item, <kbd>Tab</kbd> does not close
  the menu, and <kbd>Escape</kbd> in a submenu closes the whole menu,
  where the pattern closes only the submenu. <kbd>Left arrow</kbd>
  closes only the submenu.
- **Roles and names.** The list has `role="menu"`, and its accessible
  name is its trigger. An action and a link have `role="menuitem"`, an
  option `role="menuitemradio"` and a toggle `role="menuitemcheckbox"`,
  each with `aria-checked`, and a group
  `role="group"`, named by its label. An item that opens a submenu has
  `aria-haspopup="menu"`.
- **Trigger.** The menu sets `aria-haspopup="menu"`, `aria-expanded`
  and, while it is open, `aria-controls` on its trigger.
- **Focus management.** Focus moves to the list when the menu opens,
  and the list tracks the active item with `aria-activedescendant`.
  Opened with the keyboard, the first item is active, or the last with
  <kbd>Up arrow</kbd>. Opened with a click, no item is active until the
  pointer or a key moves to one. When the menu closes, focus returns to
  the trigger, or after a selection to the element that `finalFocus`
  returns.
- **Focus ring.** The [focus ring](../foundations/states.md#focus)
  shows on the item that a key moved to, not on the item under the
  pointer.
- **Shortcuts.** The keys at the end of an item are hidden from screen
  readers, and are no part of its name. They are not shown on a touch
  screen.
- **Not by color alone.** The selected option has a check mark, a
  shape, which is hidden from screen readers: `aria-checked` carries
  the state.
- **Target size.** On touch screens (`pointer: coarse`) an item is at
  least 44 px tall.
- **Motion and forced colors.** With reduced motion the list appears
  and disappears with no animation. In forced-colors mode the list is
  rendered by its border, and the active item by an outline.
  Automated tests cover the roles and the names, every key of the tables
  above, where focus goes on open and on close, a submenu by keyboard and
  by pointer, and axe on the open menu. Not tested with a screen reader.

[Icons](../guides/icons.md) has the icon size for each component.
[Styling](../guides/styling.md#recipes) shows how to put a recipe's
classes on your own elements.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **A context menu does not listen by itself.** Your app hears the
  `contextmenu` event, and Safari on an iPhone or an iPad sends none on a
  long press: there, only the button opens the items.
- **A shortcut is only shown.** Your app listens for the keys. A
  `MenuRadioItem` and a `MenuSub` show none.
- **A link cannot be disabled.** Leave out a link that leads nowhere
  yet.
- **<kbd>Cmd</kbd> <kbd>Enter</kbd> on a link opens no tab in WebKit.** In
  Chromium and Firefox it opens one. Tried in the WebKit that Playwright
  drives, not in Safari. A click with <kbd>Cmd</kbd> opens one in all
  three.
- **Uncontrolled only.** A `Menu` takes no `open` and no `defaultOpen`.
  `onOpenChange` reports the change.
- **A selection always closes the menu.** Only a `MenuCheckboxItem`
  leaves it open.
- **Opens under or above its trigger.** There is no `side` prop: the
  list opens under the trigger, and above it when there is no room.
- **Submenus one level deep.** A submenu inside a submenu is not tested.
- **Not responsive by itself.** It does not become a [Sheet](sheet.md)
  on a phone. For content of your own, and not a list of actions, a
  [Panel](panel.md) does.
- **A disabled trigger opens nothing.** A trigger that is `disabled`,
  or in the loading state (`busy`), does not open the menu.
- **No `id` on an item.** The items take `ref` and `data-*`, and no `id`.
- **Right-to-left.** The library does not support right-to-left
  layouts yet, so `start` and `end` are documented for left-to-right
  text only.

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component: its
structure, and every value it is rendered with.

### Form

[Parts](../architecture.md#props-or-parts): a menu holds the app's own
items. The trigger, which every menu has, is not a part but a prop, so
that a menu with nothing to open it fails to compile. A menu with no
trigger is a component of its own, `ContextMenu`, and not a `Menu`
without one: what is required of each differs, and so does where focus
returns. It hangs from an element of no size at its point. The recipe is
`@lynstack/gom-core/menu`, and the component
`@lynstack/gom-react/menu`.

It is built on the Menu of Ark UI, which positions the list, moves
through it with the keyboard, and closes it: a menu is among what Ark
UI is for
([TypeScript and React](../conventions.md#typescript-and-react)). Ark
UI's next major version wants the items of a menu in a part of their
own, a change made by hand and not by its codemod: it stays inside this
component.

Three behaviors of Ark UI's Menu are worked around, each in one module.
Ark UI sets on an option its value as the text that typeahead matches,
so an option and a toggle are rendered without that attribute
(`typed-against.ts`) and their label is matched, as for any item.
<kbd>Enter</kbd> on a link makes Ark UI click it with an event that
cannot be canceled, which a router could not take over: each menu hands
Ark UI its own way to follow a link (`follow-link.ts`). And
Ark UI finds an item of a menu by its value alone, so two groups that
each contained an option with one value shared one item: each group
prefixes the values that Ark UI sees, and removes the prefix from the
value it reports to the app (`menu-radio-group.tsx`).

### Parts

| Part               | Description                                                                |
| ------------------ | -------------------------------------------------------------------------- |
| `Menu`             | The trigger, which is the app's own button, and the list anchored to it    |
| `MenuItem`         | An action                                                                  |
| `MenuCheckboxItem` | Something that is on or off. It has a check mark at its end while it is on |
| `MenuLinkItem`     | A link to a page                                                           |
| `MenuGroup`        | Items under a label                                                        |
| `MenuRadioGroup`   | Options of which one is selected, with or without a label                  |
| `MenuRadioItem`    | One of those options. The selected one has a check mark at its end         |
| `MenuSeparator`    | A line between two sets of items                                           |
| `MenuSub`          | An item that opens a submenu next to it, and that submenu's items          |

- The trigger is the app's own [Button](button.md), or its
  [IconButton](icon-button.md), passed as `trigger`. The menu sets
  `aria-haspopup="menu"` and `aria-expanded` on it. Its text, or the
  `label` of an icon button, is the menu's accessible name too. It
  takes no `id` from the app: the menu sets its own.
- The content of an item is its label, with an icon before the text if
  the app has one, as a button's is.
- The check mark of the selected option is rendered by the component,
  16 px, in the color of the item's text: a shape, so that color is not
  the only signal. A toggle keeps the room of its check while it is off,
  so that the menu, which stays open, keeps its width.
- The keys of an item are a [Kbd](kbd.md) each, at its end, before the
  check of a toggle.
- A `MenuSub` is an item whose label is its `label`, with an arrow at
  its end, 16 px, rendered by the component. Its children are what a
  menu takes: items, groups, separators. It is rendered and tested one
  level deep.
- The list is rendered in a portal at the end of the page's `<body>`,
  above everything else, on the layer of the overlays.

### Size

| What      | Value                                                                                                  |
| --------- | ------------------------------------------------------------------------------------------------------ |
| List      | 176 px wide at least and 320 px at most, with a 1 px border and 4 px of padding                        |
| Position  | 4 px under the trigger, its start edge aligned with the trigger's; or its end edge, with `align="end"` |
| Corner    | 14 px, and 10 px on an item: the list's corner less the padding between them                           |
| Item      | 32 px tall at least, 8 px of padding at each side, with 8 px between an icon and the text              |
| Text      | 14 px on a 20 px line, at weight 500                                                                   |
| Label     | 12 px on an 18 px line, at weight 500, 8 px at each side, 6 px above it and 4 px under it              |
| Separator | A line of 1 px from edge to edge of the list, with 4 px above it and under it                          |
| Check     | 16 px, at the end of its item                                                                          |
| Shortcut  | At the end of its item, 16 px from the label at least, and 8 px before the check of a toggle           |
| Submenu   | 4 px from the list, at the end of its item, its first item level with that item                        |

- On touch screens (`pointer: coarse`) an item is 44 px tall at least,
  and shows no shortcut.
- The list is never wider than the viewport less 8 px at each side,
  and never taller than the space the viewport leaves it: then it
  scrolls.
- Where there is no room under the trigger, it opens above it. Where it
  would overflow the edge of the viewport, it shifts in.
- A submenu opens at the other side of its item where it has no room,
  and overlaps the list where it has room at neither side, as on a
  phone.
- A label too long for one line wraps.
- `className` gives the list a width between those two (`w-56`): the
  recipe sets the minimum and the maximum, and no width. It cannot go
  past them: a class for another minimum or maximum next to the
  recipe's own would apply or not by the order of the stylesheet
  ([Classes](../conventions.md#classes)).

### Colors

| What             | Token                                                         |
| ---------------- | ------------------------------------------------------------- |
| List             | `popover`, with `popover-foreground` and a border in `border` |
| Active item      | `accent`, with `accent-foreground`                            |
| Destructive item | `destructive` as text; when it is active, on `destructive/10` |
| Label            | `muted-foreground`                                            |
| Separator        | `border`                                                      |

A menu is an overlay, so it has a shadow, `shadow-float`
([Elevation](../foundations/elevation.md)). Each pair
is one that the themes are already measured at.

### States

Of the [states](../foundations/states.md), those that apply. The
menu's:

| State   | What the user sees                                                             | What happens                                                               |
| ------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| Closed  | The trigger                                                                    | Nothing of the list is in the DOM                                          |
| Opening | The list fades in from a scale of 0.97, from the trigger's corner, over 140 ms | Focus moves into it                                                        |
| Open    | The list next to the trigger, which has `aria-expanded="true"`                 | The page behind still scrolls, and the list stays anchored to its trigger  |
| Closing | It fades out, over 140 ms                                                      | It is removed from the DOM once it has faded. Focus returns to the trigger |

An item's:

| State    | What the user sees                                                            | What happens                                                                           |
| -------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| At rest  | Its label on the list                                                         |                                                                                        |
| Active   | A fill in `accent`; and the focus ring inside its edge when a key moved there | Enter, Space or a click activates it                                                   |
| Selected | A check mark at its end                                                       | An option of a `MenuRadioGroup` only                                                   |
| Checked  | A check mark at its end                                                       | A `MenuCheckboxItem` only. Enter, Space or a click toggles it, and the menu stays open |
| Disabled | 50% opacity                                                                   | It cannot be clicked, and the arrow keys skip it                                       |
| Open     | The fill in `accent` stays, and its submenu is next to it                     | An item of a `MenuSub` only                                                            |

- **One item is active at a time**, whether the pointer is over it or
  a key moved to it. Under the pointer only the fill shows; the ring is
  for keyboard focus, as [Focus](../foundations/states.md#focus) has
  it.
- **When it opens with a key, the first item is active**, or the last
  with the up arrow. Opened with a click, no item is active until the
  pointer or a key moves to one.
- **A context menu** shows the same states. It opens 4 px under its
  point, stays there while it fades out, and moves when the user
  right-clicks elsewhere.
- **It closes** when an item is selected or a link followed, with <kbd>Escape</kbd>, with
  a click on its trigger, and with a click outside it. After a click
  on another focusable element, focus stays there.
- **A submenu opens** when the pointer rests on its item for 200 ms,
  with a click on it, and with the keyboard. It closes when the pointer
  moves to another item of the list, and with the left arrow. A
  selection in it closes the whole menu, as <kbd>Escape</kbd> and a
  click outside it do.
- **A trigger that is `disabled` or `busy` opens nothing**, by a click
  or by a key.
- **After a selection focus returns to the trigger**, or to the element
  the app passes instead (`finalFocus`), such as the text the selection
  applies to.
- With reduced motion it appears and disappears with no animation.
- In forced-colors mode the list is rendered by its border, and the
  active item by an outline.
- There is no pressed (`:active`) state: a click selects, and the menu
  closes. Busy, invalid, loading (a skeleton), empty and
  failed do not apply: a menu's items are known when it opens.

### Text

The label of each item, the label of each group, and the label of each
item that opens a submenu. The component ships no built-in text. The
label of the trigger is that of the app's own button.

### Cases

An open menu covers part of the page, so each
[case](../development.md#what-checks-a-components-styles) renders the
trigger that opens it, as a dialog's do, and the contract test clicks
that trigger (`apps/site/browser/menu.test.ts`). Each is rendered in
every theme and both color schemes. All but `menu/stacked-accents`,
`menu/same-value`, `menu/context`, `menu/context-in-dialog`,
`menu/opens-another` and `menu/held` are the examples of this page, in
English. Those six are in [Vietnamese](../foundations/language.md#vietnamese):

- `menu/actions`, actions: one disabled, a separator, and one that
  deletes;
- `menu/choices`, two groups of options, each under its label;
- `menu/toggles`, items that are on or off, two with a shortcut;
- `menu/links`, an action with a shortcut, and two links;
- `menu/with-more`, an item that opens a submenu;
- `menu/at-the-end`, opened from an icon button, at the end of a row,
  with `align="end"`;
- `menu/long`, taller than the space the viewport leaves it, which
  scrolls;
- `menu/stacked-accents`, with the Vietnamese diacritics (stacked tone
  marks) Ấ, Ễ, ỗ and ự in a label and in the items, and a label long
  enough to wrap;
- `menu/groups`, two groups of items, each under its label, with a
  separator between them;
- `menu/one-item`, the menu with one action that the guide warns
  against;
- `menu/same-value`, two groups of options that each contain the same
  value;
- `menu/at-a-point`, a row with a context menu and a button that opens
  the same items;
- `menu/context`, a context menu with a submenu, which gives focus to
  the page's text when it closes;
- `menu/context-in-dialog`, a context menu in a [Dialog](dialog.md);
- `menu/opens-another`, whose item opens another menu;
- `menu/held`, toggles and links in a menu, in a submenu and in a context
  menu, with a label long enough to wrap beside its shortcut.

How a menu animates and the layer of the overlays, which a menu shares
with a dialog and a sheet, are stated in
[Motion](../foundations/motion.md), and the ring on the active item in
[Focus](../foundations/states.md#focus).

</Spec>

</Views>
