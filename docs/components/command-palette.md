# CommandPalette

A command palette lets the user run any command of your app, or go to
any of its pages, by typing a few letters of its name. It opens over the
page, usually from <kbd>⌘ K</kbd> or <kbd>Ctrl K</kbd>.

<Import of="command-palette">

```tsx
import { CommandPalette } from "@lynstack/gom-react/command-palette";
```

</Import>

<Views>

<Guide>

<Example name="command-palette/commands">

```tsx
"use client";

import { Kbd, KbdGroup } from "@lynstack/gom-react/kbd";
import { Button } from "@lynstack/gom-react/button";
import { CommandPalette } from "@lynstack/gom-react/command-palette";
import type { CommandPaletteItemGroup } from "@lynstack/gom-react/command-palette";
import { MailIcon } from "@lynstack/gom-react/icons/mail";
import { MoonIcon } from "@lynstack/gom-react/icons/moon";
import { PlusIcon } from "@lynstack/gom-react/icons/plus";
import type { ReactNode } from "react";
import { UploadIcon } from "@lynstack/gom-react/icons/upload";
import { useState } from "react";

/** What your app does with a command. Here it only says that it is done. */
type Run = (done: string) => void;

/** The commands of a project. The last one says why it cannot be used yet. */
function projectOf(run: Run): CommandPaletteItemGroup {
  return {
    items: [
      {
        icon: <PlusIcon />,
        label: "Create a project",
        onSelect: (): void => {
          run("Project created");
        },
        shortcut: ["⌘", "N"],
        value: "create",
      },
      {
        icon: <UploadIcon />,
        keywords: ["upload"],
        label: "Import a file",
        onSelect: (): void => {
          run("File imported");
        },
        value: "import",
      },
      {
        description: "Only the owner can",
        disabled: true,
        icon: <MailIcon />,
        label: "Invite a person",
        onSelect: (): void => {
          run("Person invited");
        },
        value: "invite",
      },
    ],
    label: "Project",
  };
}

/** The commands of the look of the app. */
function appearanceOf(run: Run): CommandPaletteItemGroup {
  return {
    items: [
      {
        icon: <MoonIcon />,
        keywords: ["theme", "night"],
        label: "Switch to dark mode",
        onSelect: (): void => {
          run("Dark mode is on");
        },
        value: "dark",
      },
    ],
    label: "Appearance",
  };
}

/** The keys of the list, for those who can see them: a screen reader already says how the input works. */
function keys(): ReactNode {
  return (
    <span aria-hidden="true" className="flex items-center gap-1.5">
      <KbdGroup>
        <Kbd>↑</Kbd>
        <Kbd>↓</Kbd>
      </KbdGroup>
      to move
      <Kbd className="ms-2">Enter</Kbd>
      to run
    </span>
  );
}

/** The commands of an app, in two groups. A keyword finds one by another word: "theme" finds dark mode. */
function CommandPaletteCommands(): ReactNode {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState("");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Run a command
      </Button>
      <output className="text-sm text-muted-foreground">{done}</output>
      <CommandPalette
        closeLabel="Close"
        emptyText="No command found"
        footer={keys()}
        items={[projectOf(setDone), appearanceOf(setDone)]}
        label="Run a command"
        onOpenChange={setOpen}
        open={open}
        placeholder="Type a command"
        resultsText={(count: number) => `${count} commands found`}
      />
    </div>
  );
}

export { CommandPaletteCommands };
```

</Example>

## Anatomy

A command palette has twenty parts, and you write none of them: you
pass the text and the items, and the component renders each part. The
one below is rendered inline, in a frame: a real one covers the page.

<Anatomy of="command-palette" example="command-palette/commands">

| Part              | From          | Element             | Description                                                                                               |
| ----------------- | ------------- | ------------------- | --------------------------------------------------------------------------------------------------------- |
| `backdrop`        |               | `div`               | The layer that dims the page. A click on it closes the palette.                                           |
| `positioner`      |               | `div`               | Covers the viewport and places the window near its top, at least 16 px from each edge.                    |
| `content`         | `label`       | `div role="dialog"` | The window. It traps focus while the palette is open. Its accessible name is `label`, which is not shown. |
| `root`            |               | `div`               | The column in the window: the input, the list and the footer.                                             |
| `control`         |               | `div`               | The row at the top.                                                                                       |
| `icon`            |               | `span`              | A magnifying glass, or a spinner while more items are loading.                                            |
| `input`           | `placeholder` | `input`             | Where the user types. It has focus while the palette is open.                                             |
| `closeTrigger`    | `closeLabel`  | `button`            | The close button, with its text.                                                                          |
| `body`            |               | `div`               | What scrolls under the input: the list, `role="listbox"`, or the text that stands for an empty one.       |
| `itemGroup`       | `items`       | `div role="group"`  | A group of items.                                                                                         |
| `itemGroupLabel`  | `label`       | `div`               | The heading of a group, and its accessible name.                                                          |
| `item`            | `items`       | `div role="option"` | An item. With an `href` it is an `a`.                                                                     |
| `itemIcon`        | `icon`        | `span`              | The icon of an item.                                                                                      |
| `itemContent`     |               | `span`              | The label and the description of an item.                                                                 |
| `itemText`        | `label`       | `span`              | The label of an item.                                                                                     |
| `itemMatch`       |               | `mark`              | The part of the label that matches the typed text.                                                        |
| `itemDescription` | `description` | `span`              | Quieter text after the label.                                                                             |
| `itemShortcut`    | `shortcut`    | `span`              | The keys that do the same without the palette. Not shown on touch screens.                                |
| `empty`           | `emptyText`   | `div`               | What stands in place of the list when it has no item: `emptyText` or `loadingText`.                       |
| `footer`          | `footer`      | `div`               | Your own content, under the list.                                                                         |

```tsx
<CommandPalette
  label="…"
  placeholder="…"
  closeLabel="…"
  emptyText="…"
  footer="…"
  items={[
    {
      label: "…",
      items: [{ label: "…", description: "…", icon: <svg />, shortcut: ["…"] }],
    },
  ]}
/>
```

</Anatomy>

## Usage

```tsx
"use client";

import { CommandPalette } from "@lynstack/gom-react/command-palette";
import { useEffect, useState } from "react";

export function Commands() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        setOpen(true);
      }
    };
    addEventListener("keydown", press);
    return () => removeEventListener("keydown", press);
  }, []);

  return (
    <CommandPalette
      closeLabel="Close"
      emptyText="No command found"
      items={[
        { value: "new", label: "Create a project", onSelect: createProject },
        { value: "settings", label: "Settings", href: "/settings" },
      ]}
      label="Run a command"
      onOpenChange={setOpen}
      open={open}
      placeholder="Type a command"
      resultsText={(count) => `${count} commands found`}
    />
  );
}
```

- The palette is controlled: your app keeps `open` in its own state. The
  palette listens for no shortcut, since your app knows which keys are
  free. The code above is all it takes.
- Render a button that opens it too. A shortcut cannot be seen, and a
  phone has none.
- An item does one of two things. With `onSelect` it runs your code, once
  the palette has closed and focus is back where it was. With `href` it
  is a link.
- An item matches when every word the user typed is in its `label` or its
  `keywords`, in any order. Case and diacritics do not count: `moi nguoi`
  finds "Mời người".
- The first item is always active, so <kbd>Enter</kbd> runs the best
  match. A match in the label comes before one in a keyword, the start of
  a word before the middle, and the exact diacritics before others:
  `mời` puts "Mời người" before "Dự án mới". The group with the best
  match comes first.
- `label`, `closeLabel`, `emptyText` and `resultsText` are required: they
  are what a screen reader hears. Gốm ships no text of its own.
- When the palette closes, the typed text is dropped, and focus returns
  to the element that had it, or goes to the one that `finalFocus`
  returns.
- `ref` and `id` go to the input, and `data-*` attributes to the window.

### When to use

- For an app with many commands or pages, whose users come back often: it
  is the fastest way to one they know by name.
- For a search of the whole app or site, such as the search of a
  documentation site.

### When not to use

- As the only way to a command. Some users never open the palette, so
  each command also needs its place in the interface.
- For the actions of one thing on the page, use a [Menu](menu.md).
- For choosing a value in a form, use a [Combobox](combobox.md).

### Do and don't

<Rules>

<Do example="command-palette/commands">

**Do** start the label of a command with its verb, so that the user knows
what <kbd>Enter</kbd> will do.

</Do>

<Dont example="command-palette/vague-labels">

**Don't** name only the thing. “Dark mode” may turn it on, turn it off,
or open its settings.

</Dont>

</Rules>

## Examples

### Links

An item with an `href` is a link: a click with <kbd>⌘</kbd> or
<kbd>Ctrl</kbd> held opens it in another tab, and leaves the palette
open. For a router that navigates in the page, pass `onSelect` too. It is
called in place of loading the address, and the link still opens in
another tab.

<Example name="command-palette/links">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { CommandPalette } from "@lynstack/gom-react/command-palette";
import type { CommandPaletteItem } from "@lynstack/gom-react/command-palette";
import type { ReactNode } from "react";
import { useState } from "react";

/** The pages of the app. With a router, give each an `onSelect` too, which navigates: `() => router.push("/projects")`. */
const PAGES: readonly CommandPaletteItem[] = [
  { href: "#projects", label: "Projects", value: "projects" },
  { href: "#customers", label: "Customers", value: "customers" },
  {
    description: "Settings",
    href: "#billing",
    keywords: ["invoice", "card"],
    label: "Billing",
    value: "billing",
  },
  {
    description: "Settings",
    href: "#members",
    keywords: ["people", "team"],
    label: "Members",
    value: "members",
  },
];

/** The pages of an app, as links: a click with Command or Control held opens one in another tab. */
function CommandPaletteLinks(): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Go to a page
      </Button>
      <CommandPalette
        closeLabel="Close"
        emptyText="No page found"
        items={PAGES}
        label="Go to a page"
        onOpenChange={setOpen}
        open={open}
        placeholder="Type the name of a page"
        resultsText={(count: number) => `${count} pages found`}
      />
    </>
  );
}

export { CommandPaletteLinks };
```

</Example>

### A command that asks something

`onSelect` runs after focus is back, so a command can open a
[Dialog](dialog.md). When that closes, focus returns to the element that
had it before the palette opened.

<Example name="command-palette/opens-a-dialog">

```tsx
"use client";

import { Dialog, DialogFooter } from "@lynstack/gom-react/dialog";
import type { ReactNode, RefObject } from "react";
import { useRef, useState } from "react";
import { Button } from "@lynstack/gom-react/button";
import { CommandPalette } from "@lynstack/gom-react/command-palette";

/** The two answers, each of which closes the dialog. */
function answers(
  close: () => void,
  cancel: RefObject<HTMLButtonElement | null>,
): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close} ref={cancel}>
        Keep it
      </Button>
      <Button onClick={close} variant="destructive">
        Delete the project
      </Button>
    </DialogFooter>
  );
}

/** A command that must be confirmed opens a dialog. When the dialog closes, focus is back on the button that opened the palette. */
function CommandPaletteOpensADialog(): ReactNode {
  const [open, setOpen] = useState(false);
  const [asks, setAsks] = useState(false);
  const cancel = useRef<HTMLButtonElement>(null);
  const deletes = {
    label: "Delete the project",
    onSelect: (): void => {
      setAsks(true);
    },
    value: "delete",
  };
  const close = (): void => {
    setAsks(false);
  };
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Run a command
      </Button>
      <CommandPalette
        closeLabel="Close"
        emptyText="No command found"
        items={[deletes]}
        label="Run a command"
        onOpenChange={setOpen}
        open={open}
        resultsText={(count: number) => `${count} commands found`}
      />
      <Dialog
        closeLabel="Close"
        description="Its files are deleted with it, for everyone."
        initialFocus={() => cancel.current}
        onOpenChange={setAsks}
        open={asks}
        role="alertdialog"
        title="Delete the project?"
      >
        {answers(close, cancel)}
      </Dialog>
    </>
  );
}

export { CommandPaletteOpensADialog };
```

</Example>

### Search on a server

With `filter="none"` the palette shows the items you pass, in your order.
Fetch them from `onQueryChange`, and set `loadingText` while you do. No
item is active until the text is unset, so that <kbd>Enter</kbd> never
runs a result of an older search.

<Example name="command-palette/from-a-server">

```tsx
"use client";

import { useEffect, useState } from "react";
import { Button } from "@lynstack/gom-react/button";
import { CommandPalette } from "@lynstack/gom-react/command-palette";
import type { CommandPaletteItem } from "@lynstack/gom-react/command-palette";
import type { ReactNode } from "react";

/** What a server holds, for this example. */
const NOTES: readonly CommandPaletteItem[] = [
  { href: "#budget", label: "Budget for the spring", value: "budget" },
  {
    href: "#interviews",
    label: "Interviews, first round",
    value: "interviews",
  },
  { href: "#launch", label: "Launch checklist", value: "launch" },
  { href: "#retrospective", label: "Spring retrospective", value: "retro" },
];

/** How long this server takes to answer, in ms. */
const ANSWERS_AFTER = 600;

/** The notes that the server found, and the text they answer. */
interface Found {
  readonly notes: readonly CommandPaletteItem[];
  readonly text: string;
}

/** The notes that a server finds for `text`, or nothing while it searches. In your app: a `fetch`, with an AbortController to cancel it. */
function useNotes(text: string): readonly CommandPaletteItem[] | undefined {
  const [found, setFound] = useState<Found>({ notes: [], text: "" });
  useEffect(() => {
    const wait = setTimeout(() => {
      const notes = NOTES.filter((note: CommandPaletteItem) =>
        note.label.toLowerCase().includes(text.trim().toLowerCase()),
      );
      setFound({ notes: text === "" ? [] : notes, text });
    }, ANSWERS_AFTER);
    return (): void => {
      clearTimeout(wait);
    };
  }, [text]);
  return found.text === text || text === "" ? found.notes : undefined;
}

/** A search on a server: `filter="none"` shows what your app passes, in its order, and `loadingText` says that a search is in progress. */
function CommandPaletteFromAServer(): ReactNode {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const notes = useNotes(text);
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Find a note
      </Button>
      <CommandPalette
        closeLabel="Close"
        emptyText={text === "" ? "Type a word of a note" : "No note found"}
        filter="none"
        items={notes ?? []}
        label="Find a note"
        loadingText={notes === undefined ? "Searching…" : undefined}
        onOpenChange={setOpen}
        onQueryChange={setText}
        open={open}
        placeholder="Search the notes"
        resultsText={(count: number) => `${count} notes found`}
      />
    </>
  );
}

export { CommandPaletteFromAServer };
```

</Example>

### Recent commands

The palette shows `items` in your order while nothing is typed. To put
recent commands first, keep their `value`s, and pass them as the first
group. An item may stand once only, so leave it out of its own group.

<Example name="command-palette/recent">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { CommandPalette } from "@lynstack/gom-react/command-palette";
import type { CommandPaletteItem } from "@lynstack/gom-react/command-palette";
import type { ReactNode } from "react";
import { useState } from "react";

/** The commands of the app, by their `value`. */
const LABELS: Readonly<Record<string, string>> = {
  create: "Create a project",
  dark: "Switch to dark mode",
  import: "Import a file",
  invite: "Invite a person",
};

/** The last two commands stay first. */
const KEPT = 2;

/** The commands that were run last come first, in a group of their own, and are left out of the other. */
function CommandPaletteRecent(): ReactNode {
  const [open, setOpen] = useState(false);
  const [recent, setRecent] = useState<readonly string[]>(["invite"]);

  function itemOf(value: string): CommandPaletteItem {
    return {
      label: LABELS[value] ?? value,
      onSelect: (): void => {
        const others = recent.filter((one) => one !== value);
        setRecent([value, ...others].slice(0, KEPT));
      },
      value,
    };
  }

  const rest = Object.keys(LABELS).filter((value) => !recent.includes(value));
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Run a command
      </Button>
      <CommandPalette
        closeLabel="Close"
        emptyText="No command found"
        items={[
          { items: recent.map((value) => itemOf(value)), label: "Recent" },
          { items: rest.map((value) => itemOf(value)), label: "Commands" },
        ]}
        label="Run a command"
        onOpenChange={setOpen}
        open={open}
        placeholder="Type a command"
        resultsText={(count: number) => `${count} commands found`}
      />
    </>
  );
}

export { CommandPaletteRecent };
```

</Example>

## Props

<Props of="CommandPaletteProps">

| Prop            | Type                                                         | Default      | Description                                                                                                                                                                                                                                                                                                   |
| --------------- | ------------------------------------------------------------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`          | `boolean`                                                    | Required     | Whether the palette is open. The palette is controlled: it renders what this says. Your app opens it, from a button and from a shortcut that it listens for.                                                                                                                                                  |
| `onOpenChange`  | `(open: boolean) => void`                                    | Required     | Called with `false` when the palette closes: when the user selects an item, with the close button, with Escape or with a click on the backdrop. Set `open` from it.                                                                                                                                           |
| `label`         | `string`                                                     | Required     | What the palette is for: "Search or run a command". It is the accessible name of the window, of the input and of the list, and it is not shown.                                                                                                                                                               |
| `items`         | `readonly (CommandPaletteItem \| CommandPaletteItemGroup)[]` | Required     | The items, in the order they are shown while nothing is typed: each an item, or a group of items under a heading.                                                                                                                                                                                             |
| `closeLabel`    | `string`                                                     | Required     | The text of the close button, at the end of the input: "Close". It is shown, since a cross beside a search is read as clearing it.                                                                                                                                                                            |
| `emptyText`     | `string`                                                     | Required     | The text in place of the list when it has no item: "No command found". Screen readers announce it.                                                                                                                                                                                                            |
| `resultsText`   | `(count: number) => string`                                  | Required     | What screen readers announce once the user stops typing, from the number of items that match: `(count) => count + " results"`.                                                                                                                                                                                |
| `placeholder`   | `string`                                                     | —            | The text the input shows while it is empty: what to type.                                                                                                                                                                                                                                                     |
| `filter`        | `"contains" \| "none"`                                       | `"contains"` | Which items show for what the user typed. `contains` shows those that have every word of it in their label or their keywords, whatever the diacritics and the capitals, the best match first. `none` shows all of `items`, in your order: your app finds them, on a server for example, from `onQueryChange`. |
| `onQueryChange` | `(text: string) => void`                                     | —            | Called with the text as the user types it, and with `""` once it is dropped, when the palette has closed.                                                                                                                                                                                                     |
| `loadingText`   | `string`                                                     | —            | The text shown while your app fetches items: "Searching…". While it is set, a spinner shows, no item is active until the user moves to one, and the text stands in place of the list when it has no item. Screen readers announce it.                                                                         |
| `footer`        | `ReactNode`                                                  | —            | The last row of the window, under the list: your own content, such as the keys of the list. It stays in place while the list scrolls.                                                                                                                                                                         |
| `finalFocus`    | `() => HTMLElement \| null`                                  | —            | Returns the element that receives focus when the palette closes. When it is omitted or returns `null`, focus returns to the element that had it when the palette opened.                                                                                                                                      |
| `id`            | `string`                                                     | —            | The `id` of the input. Generated with `useId` when omitted.                                                                                                                                                                                                                                                   |
| `ref`           | `Ref<HTMLInputElement>`                                      | —            | A ref to the input. It is `null` while the palette is closed.                                                                                                                                                                                                                                                 |
| `data-*`        | `boolean \| number \| string`                                | —            | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                                                                     |

</Props>

### Props of an item

An item has all of these, and then `onSelect`, `href` or both.

<Props of="CommandPaletteItemBase">

| Prop          | Type                | Default  | Description                                                                                                                                                                                                                             |
| ------------- | ------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`       | `string`            | Required | What tells the item from the others. Unique within the palette, and not shown.                                                                                                                                                          |
| `label`       | `string`            | Required | The item's label. It is text: what the user types is searched in it. Start a command with its verb: "Invite a person".                                                                                                                  |
| `keywords`    | `readonly string[]` | —        | Other words that find the item, which are not shown: a synonym, an old name. An item found by its label is listed before one that a keyword finds.                                                                                      |
| `description` | `string`            | —        | Quieter text after the label: the page that holds a heading, why a command is disabled. Screen readers read it after the label. It is not searched: repeat it in `keywords` for that.                                                   |
| `icon`        | `ReactNode`         | —        | An icon before the label: your own `<svg>`, 16 px (`size-4`). It is decorative: hide it from screen readers (`aria-hidden`).                                                                                                            |
| `shortcut`    | `readonly string[]` | —        | The keys that do the same without the palette, each as it is printed on the keyboard: `["⌘", "N"]`. They are shown at the end of the item, except on a touch screen, and a screen reader does not read them. Your app listens for them. |
| `disabled`    | `boolean`           | `false`  | The item cannot be selected. It cannot be clicked, and the arrow keys skip it.                                                                                                                                                          |

</Props>

Each of these two is required only without the other:

<Props of="CommandPaletteItemAction">

| Prop       | Type         | Default  | Description                                                                                                                                                                                                                                                    |
| ---------- | ------------ | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onSelect` | `() => void` | Required | Called when the user selects the item, with a click or Enter, once the palette is closed and focus is back where it was: it can open a dialog, or move focus. With an `href` too, it is called in place of loading the address: pass your router's navigation. |
| `href`     | `string`     | Required | The address that the item leads to. The item is then a link, which a click with Command or Control held opens in another tab.                                                                                                                                  |

</Props>

### Props of a group of items

<Props of="CommandPaletteItemGroup">

| Prop    | Type                            | Default  | Description                                                                 |
| ------- | ------------------------------- | -------- | --------------------------------------------------------------------------- |
| `label` | `ReactNode`                     | Required | The heading, shown above the items. It is the group's accessible name.      |
| `items` | `readonly CommandPaletteItem[]` | Required | The items of the group, in the order they are shown while nothing is typed. |

</Props>

## Keyboard interactions

Focus stays in the input. The arrow keys move through the list from
there.

| Key                                        | Action                                                                |
| ------------------------------------------ | --------------------------------------------------------------------- |
| A letter                                   | Shows the items that match. The first one is active.                  |
| <kbd>Down arrow</kbd>, <kbd>Up arrow</kbd> | Moves to the next item or the previous one. Goes round at each end.   |
| <kbd>Home</kbd>, <kbd>End</kbd>            | Moves to the first item or the last.                                  |
| <kbd>Enter</kbd>                           | Closes the palette, and runs the active item or follows its link.     |
| <kbd>Escape</kbd>                          | Closes the palette, and runs nothing.                                 |
| <kbd>Tab</kbd>                             | Moves between the input, the close button and what your footer holds. |

The keys skip a disabled item. A key that an input method takes to write
a word, such as Telex or a Japanese keyboard, is left to it.

## Accessibility

Accessibility (a11y) of the command palette:

- **Pattern.** It is a
  [modal dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
  that holds an
  [editable combobox with a list](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/),
  whose list is always open.
- **Roles and names.** The window has `role="dialog"` and
  `aria-modal="true"`, the input `role="combobox"`, and the list
  `role="listbox"`. Each is named by `label`. The input names the active
  item with `aria-activedescendant`, and that item has
  `aria-selected="true"`.
- **Announcements.** A second after the user stops typing, a live region
  says what the search gave: `resultsText`, `emptyText` or
  `loadingText`.
- **Focus.** It moves to the input when the palette opens, stays inside
  while it is open, and returns when it closes.
- **Shortcuts.** The keys of an item are hidden from screen readers,
  which would read them as part of its name.
- **Target size.** On touch screens (`pointer: coarse`) each item and the
  close button are at least 44 px tall.
- **Not color alone.** The active item has a ring as well as a fill.

Automated tests cover the roles and the names, the keys of the table
above, where focus goes, forced colors, and axe on every case. Tried by
hand in Safari on the iOS 26.5 simulator: the list ends above the
on-screen keyboard, and the Vietnamese (Telex) keyboard types and runs a
command. Not tested with a screen reader.

### Limitations

- **One level.** An item cannot open a second list. Open a
  [Dialog](dialog.md) from it to ask for more.
- **No shortcut of its own**, and no memory of recent commands: both are
  your app's.
- **Every item that matches is in the DOM.** A list of thousands is not
  virtualized: find them on a server.
- **Right-to-left.** The library does not support right-to-left layouts
  yet.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a command palette is one
control. Its recipe is `@lynstack/gom-core/command-palette`, and the
component `@lynstack/gom-react/command-palette`.

It is Ark UI's Combobox inside Ark UI's Dialog. Read in the installed
version, 5.40.3:

- **The list never closes by itself.** The Combobox is kept open, with
  its own layer off, and the Dialog closes both.
- **The component holds the text of the input itself**, as a
  [Combobox](combobox.md#form) does, and matches the items
  (`command-match.ts`). The state lives in the window, so it goes with it.
- **Enter is the component's own** (`palette-keys.ts`). It presses the
  active item, so that a link is followed as when it is clicked, and it
  finds the best match in the moment before Ark UI makes it active.
- **A command runs two timers after the palette closes** (`choose.ts`).
  Ark UI gives focus back in a timer. A command that ran before it would
  have its own focus taken away, and a dialog it opened would give focus
  back to an input that is gone.
- **`aria-selected` follows the active item.** Ark UI sets it for a value
  that is chosen, and a palette keeps none.

### Parts

A part has the name that Ark UI gives it in its Dialog or its Combobox.
It has no name for `icon`, `body`, `itemIcon`, `itemContent`,
`itemMatch`, `itemDescription`, `itemShortcut` and `footer`.

### Size

| What                  | Value                                                                      | On touch screens                                          |
| --------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------- |
| Window                | 640 px wide at most, 16 px from each edge at least, with a corner of 20 px | The same                                                  |
| Distance from the top | 12% of the viewport, or 16 px in one narrower than 640 px                  | The same                                                  |
| Text of the input     | 16 px on a 28 px line, 14 px above and under it                            | The same                                                  |
| Close button          | As a `sm` [Button](button.md#measures), 32 px tall                         | 44 px                                                     |
| List                  | 384 px tall at most, 8 px at each side                                     | 38% of the viewport at most, above the on-screen keyboard |
| Item                  | At least 40 px tall, with a corner of 12 px and 14 px text at weight 500   | At least 44 px tall                                       |
| Heading, description  | 12 px on an 18 px line                                                     | The same                                                  |
| Icon                  | 16 px                                                                      | The same                                                  |
| Footer                | 12 px text on a 20 px line                                                 | The same                                                  |

- The window is placed by its top, not centered, so that the input stays
  where it is while the list grows and shrinks.
- A long label wraps, and its description goes under it.

### Colors

| What                                             | Value                                                         |
| ------------------------------------------------ | ------------------------------------------------------------- |
| Backdrop                                         | `scrim`                                                       |
| Window                                           | `popover`, with `popover-foreground` and a border in `border` |
| Active item                                      | `accent`, with `accent-foreground` and a ring in `ring`       |
| Matched text                                     | `highlight`, with `highlight-foreground`                      |
| Placeholder, heading, description, icons, footer | `muted-foreground`                                            |
| Close button                                     | As a `ghost` [Button](button.md)                              |

### States

| State         | What the user sees                                                    | Behavior                                                    |
| ------------- | --------------------------------------------------------------------- | ----------------------------------------------------------- |
| Closed        | Nothing                                                               | Nothing of it is in the DOM                                 |
| Open          | Every item, with the first one active                                 | Focus is in the input, and the page behind is inert         |
| Typing        | The items that match, the best first and active, with the text marked |                                                             |
| Nothing found | `emptyText`                                                           | <kbd>Enter</kbd> does nothing                               |
| Loading       | A spinner and `loadingText`                                           | No item is active                                           |
| Loading more  | The items, with a spinner in place of the magnifying glass            | No item is active until the user moves to one               |
| Disabled item | Dimmed to half                                                        | `aria-disabled="true"`. The keys skip it, and it is no link |

### Motion

The window and its backdrop enter and exit as a
[Dialog](dialog.md#states)'s, over 140 ms.

### Text

Every text is a prop. `label` is only read, and `closeLabel` is shown: a
cross beside a search is read as clearing it.

### Cases

Each [case](../development.md#what-checks-a-components-styles) renders a
button that opens the palette, and the contract test clicks it
(`apps/site/browser/command-palette.test.ts`). The examples of this page
have their text in English, and the other cases in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `command-palette/commands`,
  `command-palette/links`, `command-palette/opens-a-dialog`,
  `command-palette/from-a-server`, `command-palette/recent`, and
  `command-palette/vague-labels`, what not to do;
- `command-palette/everything`, with all that an item may have;
- `command-palette/long-list`, thirty items in no group, which scroll;
- `command-palette/loading` and `command-palette/loading-more`;
- `command-palette/stacked-accents`, with Ấ, Ễ, ỗ and ự in every text.

</Spec>

</Views>
