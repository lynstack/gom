# Sidebar

A sidebar is the main navigation of an app: a column of links beside the
page. It can collapse to its icons, and on a phone it is a
[sheet](sheet.md).

<Import of="sidebar">

```tsx
import {
  Sidebar,
  SidebarBody,
  SidebarButton,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarLink,
  SidebarSubmenu,
} from "@lynstack/gom-react/sidebar";
```

</Import>

<Views>

<Guide>

<Example name="sidebar/app">

```tsx
"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import type { ReactElement, ReactNode } from "react";
import {
  Sidebar,
  SidebarBody,
  SidebarButton,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarLink,
  SidebarSubmenu,
} from "@lynstack/gom-react/sidebar";
import { Avatar } from "@lynstack/gom-react/avatar";
import { FileIcon } from "@lynstack/gom-react/icons/file";
import { FlameIcon } from "@lynstack/gom-react/icons/flame";
import { HelpIcon } from "@lynstack/gom-react/icons/help";
import { IconButton } from "@lynstack/gom-react/icon-button";
import { InboxIcon } from "@lynstack/gom-react/icons/inbox";
import { MenuIcon } from "@lynstack/gom-react/icons/menu";
import { useState } from "react";

/** A page of the app, as the sidebar lists it. */
interface Page {
  readonly count?: number;
  readonly href: string;
  readonly icon?: Readonly<ReactElement>;
  readonly name: string;
}

const INBOX: Page = {
  count: 12,
  href: "/inbox",
  icon: <InboxIcon />,
  name: "Inbox",
};
const GLAZES: readonly Page[] = [
  { href: "/glazes/celadon", name: "Celadon" },
  { href: "/glazes/crackle", name: "Crackle" },
];
const KILNS: Page = { href: "/kilns", icon: <FlameIcon />, name: "Kilns" };
const HELP: Page = { href: "/help", icon: <HelpIcon />, name: "Help" };

/** Where the user is: the address of the page that is open, and what opens another. */
interface Place {
  readonly handleFollow: (href: string) => void;
  readonly open: string;
}

/** The link to a page. */
function linkTo(page: Page, place: Place): ReactNode {
  return (
    <SidebarLink
      count={page.count}
      current={page.href === place.open}
      href={page.href}
      icon={page.icon}
      key={page.href}
      onFollow={place.handleFollow}
    >
      {page.name}
    </SidebarLink>
  );
}

/** The pages of the workshop, one of them a row that opens its own. */
function workshop(place: Place): ReactNode {
  return (
    <SidebarGroup label="Workshop">
      <SidebarSubmenu defaultOpen icon={<FileIcon />} label="Glazes">
        {GLAZES.map((glaze: Page): ReactNode => linkTo(glaze, place))}
      </SidebarSubmenu>
      {linkTo(KILNS, place)}
    </SidebarGroup>
  );
}

/** The account of the user, whose menu opens from a row. */
function account(place: Place): ReactNode {
  return (
    <Menu
      trigger={
        <SidebarButton icon={<Avatar identity={2} initials="LN" />}>
          Linh Nguyen
        </SidebarButton>
      }
    >
      <MenuItem
        onSelect={() => {
          place.handleFollow("/settings");
        }}
      >
        Settings
      </MenuItem>
      <MenuItem
        onSelect={() => {
          place.handleFollow("/signed-out");
        }}
      >
        Sign out
      </MenuItem>
    </Menu>
  );
}

/** What the sidebar holds. */
function parts(place: Place): ReactNode {
  return (
    <>
      <SidebarHeader icon={<FlameIcon className="size-6 text-primary" />}>
        Studio
      </SidebarHeader>
      <SidebarBody>
        <SidebarGroup>{linkTo(INBOX, place)}</SidebarGroup>
        {workshop(place)}
      </SidebarBody>
      <SidebarFooter>
        {linkTo(HELP, place)}
        {account(place)}
      </SidebarFooter>
    </>
  );
}

/** The page, with the button that opens the sidebar where there is no room for a column. */
function content(at: string, handleOpen: () => void): ReactNode {
  return (
    <div className="flex min-w-0 flex-1 items-start gap-2 p-4">
      <IconButton
        className="md:hidden"
        label="Open the menu"
        onClick={handleOpen}
      >
        <MenuIcon className="size-5" />
      </IconButton>
      <p className="min-w-0 py-2.5 text-sm text-muted-foreground">
        The page at {at}
      </p>
    </div>
  );
}

/** The sidebar of an app beside its page: groups, a submenu, the help and the account. */
function SidebarApp(): ReactNode {
  const [at, setAt] = useState(INBOX.href);
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  // A link closes the sheet of a phone by itself, and an item of the account's menu does not.
  const handleFollow = (href: string): void => {
    setAt(href);
    setOpen(false);
  };
  return (
    <div className="flex h-130 w-full overflow-hidden rounded-2xl border border-border bg-background">
      <Sidebar
        closeLabel="Close"
        collapseLabel="Collapse"
        collapsed={collapsed}
        expandLabel="Expand"
        label="Studio"
        onCollapsedChange={setCollapsed}
        onOpenChange={setOpen}
        open={open}
      >
        {parts({ handleFollow, open: at })}
      </Sidebar>
      {content(at, () => {
        setOpen(true);
      })}
    </div>
  );
}

export { SidebarApp };
```

</Example>

## Anatomy

A sidebar is made of parts, since it holds the links of your app. You
write eight components, and they render the rest.

<Anatomy of="sidebar" example="sidebar/app">

| Part             | From               | Element         | Description                                                                           |
| ---------------- | ------------------ | --------------- | ------------------------------------------------------------------------------------- |
| `root`           | `<Sidebar>`        | `nav`           | The column, 256 px wide, or 60 px once collapsed.                                     |
| `header`         | `<SidebarHeader>`  | `div`           | The top. The sheet leaves it out, since its title stands there.                       |
| `headerIcon`     | `icon`             | `span`          | Your logo, which stays once collapsed.                                                |
| `headerText`     | `children`         | `span`          | The name of your app.                                                                 |
| `body`           | `<SidebarBody>`    | `div`           | The groups. It scrolls when they are taller than the space that is left.              |
| `collapse`       | `collapseLabel`    | `div`           | The line of the button that collapses the sidebar. Rendered with `onCollapsedChange`. |
| `footer`         | `<SidebarFooter>`  | `div`           | What stays in sight: the help, the account.                                           |
| `itemGroup`      | `<SidebarGroup>`   | `div`           | Links that belong together.                                                           |
| `itemGroupLabel` | `label`            | `span`          | The name of a group.                                                                  |
| `separator`      |                    | `span`          | The line that stands for the name once collapsed.                                     |
| `list`           |                    | `ul`            | The rows of a group, or of a submenu.                                                 |
| `item`           | `<SidebarLink>`    | `a` or `button` | One row. A `<SidebarButton>` is a button.                                             |
| `submenu`        | `<SidebarSubmenu>` | `div`           | A row with the pages under it.                                                        |
| `triggerItem`    | `label`            | `button`        | The row of a submenu, which opens and closes its pages.                               |
| `icon`           | `icon`             | `span`          | The icon of a row, 20 px, or an avatar of 28 px.                                      |
| `itemText`       |                    | `span`          | The name of a row, cut with an ellipsis where it does not fit.                        |
| `count`          | `count`            | `span`          | How many things wait there.                                                           |
| `mark`           |                    | `span`          | The dot that stands for the number once collapsed.                                    |
| `itemIndicator`  |                    | `svg`           | The arrow of a submenu, which points up while its pages are open.                     |
| `itemContent`    |                    | `div`           | What opens and closes under a row.                                                    |
| `itemBody`       | `children`         | `div`           | The pages of a submenu, beside a line.                                                |
| `popoverLabel`   |                    | `span`          | The name of the submenu over its pages, in the popover of a collapsed sidebar.        |
| `popoverBody`    |                    | `div`           | The pages in that popover.                                                            |

```tsx
<Sidebar
  closeLabel="Close"
  collapseLabel="Collapse"
  collapsed={collapsed}
  expandLabel="Expand"
  label="Studio"
  onCollapsedChange={setCollapsed}
  onOpenChange={setOpen}
  open={open}
>
  <SidebarHeader icon={<Logo />}>Studio</SidebarHeader>
  <SidebarBody>
    <SidebarGroup label="Workshop">
      <SidebarSubmenu icon={<FileIcon />} label="Glazes">
        <SidebarLink href="/glazes/celadon">Celadon</SidebarLink>
      </SidebarSubmenu>
      <SidebarLink count={12} href="/inbox" icon={<InboxIcon />}>
        Inbox
      </SidebarLink>
    </SidebarGroup>
  </SidebarBody>
  <SidebarFooter>
    <SidebarButton icon={<HelpIcon />}>Help</SidebarButton>
  </SidebarFooter>
</Sidebar>
```

</Anatomy>

## Usage

```tsx
"use client";

import {
  Sidebar,
  SidebarBody,
  SidebarGroup,
  SidebarLink,
} from "@lynstack/gom-react/sidebar";
import { InboxIcon } from "@lynstack/gom-react/icons/inbox";
import { useState } from "react";

function AppSidebar() {
  const [open, setOpen] = useState(false);
  return (
    <Sidebar
      closeLabel="Close"
      label="Studio"
      onOpenChange={setOpen}
      open={open}
    >
      <SidebarBody>
        <SidebarGroup>
          <SidebarLink current href="/inbox" icon={<InboxIcon />}>
            Inbox
          </SidebarLink>
        </SidebarGroup>
      </SidebarBody>
    </Sidebar>
  );
}
```

- Put it beside the page in a row (`flex`). It is as tall as that row. In
  a page that scrolls, give it `className="sticky top-0 h-dvh"`.
- `label` is the name of the navigation, and the title of the sheet.
- Mark the page that is open with `current`, on one link.
- Each link has an `icon`, which is all that a collapsed sidebar shows.
  A tooltip then shows the name.
- `onFollow` is for the router of your app: it is called on a plain press,
  in place of loading the page. A press with <kbd>Ctrl</kbd>,
  <kbd>⌘</kbd>, <kbd>Shift</kbd> or <kbd>Alt</kbd> is the browser's.
- Under 768 px the sidebar is a sheet, closed at first. Your app opens it
  with a button of its own, and keeps `open`
  ([On a phone](#on-a-phone)).
- `count` is part of the name of a row, which a screen reader reads as
  "Inbox 12".

### When to use

- For an app with more than five places to go to, used for long on a wide
  screen: an editor, a console, an inbox.

### When not to use

- For a site that is read, put the links in a header.
- For views of one subject, use [Tabs](tabs.md).
- For a tree of files, use a tree of your own: a sidebar has one level
  under a row.

### Do and don't

<Rules>

<Do example="sidebar/app">

**Do** put first what the user opens most, and keep the help and the
account in the footer, in sight at any height.

</Do>

<Dont example="sidebar/actions">

**Don't** put the actions of one page in it. Use a
[Toolbar](toolbar.md) or a [Menu](menu.md) in that page.

</Dont>

</Rules>

## Examples

### Collapsed

With `collapsed`, `onCollapsedChange`, `collapseLabel` and `expandLabel`,
the sidebar has a button under its links that collapses it to a column of
icons, and expands it again. No icon moves sideways, and the button stays
under the pointer.

Your app keeps `collapsed`. Keep it in a cookie, so that your server
renders the page with the right width at once:
[The frame of an app](../guides/patterns.md#the-frame-of-an-app) has the
code for Next.js.

There is no shortcut: <kbd>Ctrl</kbd> <kbd>B</kbd> is bold in an editor.
If your app has one, change `collapsed` from it.

### Collapsed by a button of your own

To collapse the sidebar from elsewhere, such as the header of the page,
pass `collapsed` alone. The sidebar then has no such button. Your button
says what it does next, in its `label`, and the icon is
`@lynstack/gom-react/icons/panel`.

<Example name="sidebar/own-button">

```tsx
"use client";

import {
  Sidebar,
  SidebarBody,
  SidebarGroup,
  SidebarLink,
} from "@lynstack/gom-react/sidebar";
import { ClockIcon } from "@lynstack/gom-react/icons/clock";
import { FileIcon } from "@lynstack/gom-react/icons/file";
import { IconButton } from "@lynstack/gom-react/icon-button";
import { MenuIcon } from "@lynstack/gom-react/icons/menu";
import { PanelIcon } from "@lynstack/gom-react/icons/panel";
import type { ReactNode } from "react";
import { useState } from "react";

/** The pages of the editor. */
function pages(): ReactNode {
  return (
    <SidebarGroup>
      <SidebarLink current href="#drafts" icon={<FileIcon />}>
        Drafts
      </SidebarLink>
      <SidebarLink href="#recent" icon={<ClockIcon />}>
        Recent
      </SidebarLink>
    </SidebarGroup>
  );
}

/** What the two buttons of the page do: one where the sidebar is a column, one where it is a sheet. */
interface Buttons {
  readonly collapsed: boolean;
  readonly handleCollapse: () => void;
  readonly handleOpen: () => void;
}

/** The header of the page, with the button that suits the width of the screen. */
function header(buttons: Buttons): ReactNode {
  return (
    <div className="p-3">
      <IconButton
        className="max-md:hidden"
        label={
          buttons.collapsed ? "Expand the sidebar" : "Collapse the sidebar"
        }
        onClick={buttons.handleCollapse}
      >
        <PanelIcon className="size-5" />
      </IconButton>
      <IconButton
        className="md:hidden"
        label="Open the sidebar"
        onClick={buttons.handleOpen}
      >
        <MenuIcon className="size-5" />
      </IconButton>
    </div>
  );
}

/** A sidebar with no button of its own: one in the header of the page collapses it. */
function SidebarOwnButton(): ReactNode {
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <div className="flex h-64 w-full overflow-hidden rounded-2xl border border-border bg-background">
      <Sidebar
        closeLabel="Close"
        collapsed={collapsed}
        label="Editor"
        onOpenChange={setOpen}
        open={open}
      >
        <SidebarBody>{pages()}</SidebarBody>
      </Sidebar>
      {header({
        collapsed,
        handleCollapse: () => {
          setCollapsed(!collapsed);
        },
        handleOpen: () => {
          setOpen(true);
        },
      })}
    </div>
  );
}

export { SidebarOwnButton };
```

</Example>

### Pages under a row

A `SidebarSubmenu` is a row that opens the pages under it. Its links take
no icon, and hold no other submenu.

- It opens in place. Collapsed, the sidebar has no room for it, and the
  row opens its pages in a popover beside it.
- The row is not a page itself. If the subject has an overview, make it
  the first link.
- `defaultOpen` opens it at first. To control it, pass `open` and
  `onOpenChange`.
- While its pages are out of sight, and one of them is the page that is
  open, the row takes the look of that page.

### On a phone

Under 768 px there is no room for a column, and the sidebar is a
[Sheet](sheet.md). The button that opens it is yours, since it stands in
the header of your page: an [IconButton](icon-button.md) with
`className="md:hidden"`, which sets `open`. Following a link closes the
sheet: `onOpenChange` is called with `false`.

Only a `SidebarLink` does that. A `SidebarButton` leaves the sheet open,
since it may be the trigger of a menu, which opens over the sheet. So when
the user chooses in that menu, or presses a button that leads elsewhere,
set `open` to `false` yourself, as the first example does in
`handleFollow`.

The sheet is never collapsed, and leaves out the header and the collapse
button.

Before JavaScript loads, a phone shows neither the column nor the sheet.
Keep a link to what matters most in the page.

## Props

### Props of Sidebar

<Props of="SidebarProps">

| Prop                | Type                           | Default  | Description                                                                                                                                                                                                 |
| ------------------- | ------------------------------ | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`             | `string`                       | Required | The accessible name of the navigation, which is not visible beside the page. It is the title of the sheet.                                                                                                  |
| `open`              | `boolean`                      | Required | Whether the sheet is open. Under 768 px there is no room for a column: the sidebar is then a Sheet, which a button of your app opens. On a wider screen it changes nothing.                                 |
| `onOpenChange`      | `(open: boolean) => void`      | Required | Called with `false` when the user closes the sheet, or follows a link in it. Set `open` from it.                                                                                                            |
| `closeLabel`        | `string`                       | Required | The accessible name of the button that closes the sheet.                                                                                                                                                    |
| `collapsed`         | `boolean`                      | `false`  | Whether the sidebar shows its icons alone, 60 px wide in place of 256 px. Your app keeps it: in a cookie, so that the server renders the right width. The sheet is never collapsed.                         |
| `onCollapsedChange` | `(collapsed: boolean) => void` | —        | Called with what `collapsed` should be, when the user presses the button under the links. Without it the sidebar has no such button: with `collapsed` alone, your app collapses it by a control of its own. |
| `collapseLabel`     | `string`                       | —        | The text of the button that collapses the sidebar.                                                                                                                                                          |
| `expandLabel`       | `string`                       | —        | The text of the same button once the sidebar is collapsed, shown in its tooltip.                                                                                                                            |
| `children`          | `ReactNode`                    | Required | A `SidebarHeader`, a `SidebarBody` and a `SidebarFooter`, in this order.                                                                                                                                    |
| `className`         | `string`                       | —        | Classes for layout only, on the column and not in the sheet. It is as tall as the row it stands in: in a page that scrolls, use `sticky top-0 h-dvh`.                                                       |
| `id`                | `string`                       | —        | The `id` of the `<nav>`. When omitted, it has none.                                                                                                                                                         |
| `ref`               | `Ref<HTMLElement>`             | —        | A ref to the `<nav>`. It is `null` under 768 px while the sheet is closed.                                                                                                                                  |
| `data-*`            | `boolean \| number \| string`  | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.   |

</Props>

### Props of SidebarHeader

<Props of="SidebarHeaderProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `icon`      | `Readonly<ReactElement>`      | Required | Your logo, 28 px at most. Collapsed, the sidebar shows it alone. Hide it from screen readers with `aria-hidden`, as the icons of the library are already.                                                 |
| `children`  | `ReactNode`                   | Required | The name of your app.                                                                                                                                                                                     |
| `className` | `string`                      | —        | Classes for layout only.                                                                                                                                                                                  |
| `id`        | `string`                      | —        | The `id` of the element. When omitted, it has none.                                                                                                                                                       |
| `ref`       | `Ref<HTMLDivElement>`         | —        | A ref to the element, a `<div>`.                                                                                                                                                                          |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

### Props of SidebarGroup

<Props of="SidebarGroupProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`     | `string`                      | —        | The name of the group, over its rows. Collapsed, a line stands in its place. Leave it out for the first group, whose pages need none.                                                                     |
| `children`  | `ReactNode`                   | Required | The `SidebarLink`s, `SidebarSubmenu`s and `SidebarButton`s of the group.                                                                                                                                  |
| `className` | `string`                      | —        | Classes for layout only.                                                                                                                                                                                  |
| `id`        | `string`                      | —        | The `id` of the element. When omitted, it has none.                                                                                                                                                       |
| `ref`       | `Ref<HTMLDivElement>`         | —        | A ref to the element, a `<div>`.                                                                                                                                                                          |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

### Props of SidebarLink

<Props of="SidebarLinkProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                                     |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `href`      | `string`                      | Required | The address of the page.                                                                                                                                                                                        |
| `children`  | `string`                      | Required | The name of the page. It is cut with an ellipsis where it does not fit.                                                                                                                                         |
| `icon`      | `Readonly<ReactElement>`      | —        | The icon, 20 px whatever its own size. Collapsed, the sidebar shows it alone, so each link needs one, except those in a `SidebarSubmenu`, which show none. The sidebar warns in development when it is missing. |
| `current`   | `boolean`                     | `false`  | Whether this is the page that is open. It is then exposed as `aria-current="page"`.                                                                                                                             |
| `count`     | `ReactNode`                   | —        | How many things wait there, at the end of the row. Collapsed, a dot stands for it, and the tooltip holds it. It is part of the accessible name.                                                                 |
| `onFollow`  | `(href: string) => void`      | —        | Called with `href` in place of loading the page, for the router of your app. A press with Ctrl, Cmd, Shift or Alt stays the browser's.                                                                          |
| `className` | `string`                      | —        | Classes for layout only, on the link.                                                                                                                                                                           |
| `id`        | `string`                      | —        | The `id` of the link. When omitted, it has none of yours.                                                                                                                                                       |
| `ref`       | `Ref<HTMLAnchorElement>`      | —        | A ref to the link, an `<a>`.                                                                                                                                                                                    |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.       |

</Props>

### Props of SidebarButton

<Props of="SidebarButtonProps">

| Prop        | Type                                             | Default  | Description                                                                                                                                                                                               |
| ----------- | ------------------------------------------------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `string`                                         | Required | The name of the button. It is cut with an ellipsis where it does not fit.                                                                                                                                 |
| `icon`      | `Readonly<ReactElement>`                         | Required | The icon, 20 px whatever its own size, or an Avatar of size `md`. Collapsed, the sidebar shows it alone.                                                                                                  |
| `count`     | `ReactNode`                                      | —        | How many things wait there, at the end of the row. Collapsed, a dot stands for it, and the tooltip holds it. It is part of the accessible name.                                                           |
| `onClick`   | `(event: MouseEvent<HTMLButtonElement>) => void` | —        | Called on a click. A `Menu` or a `Popover` whose trigger it is opens by itself. On a phone it leaves the sheet open: if it leads elsewhere, set `open` to `false`.                                        |
| `className` | `string`                                         | —        | Classes for layout only, on the button.                                                                                                                                                                   |
| `id`        | `string`                                         | —        | The `id` of the button. Leave it out for a trigger, which takes its own.                                                                                                                                  |
| `ref`       | `Ref<HTMLButtonElement>`                         | —        | A ref to the `<button>`.                                                                                                                                                                                  |
| `data-*`    | `boolean \| number \| string`                    | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

### Props of SidebarSubmenu

<Props of="SidebarSubmenuProps">

| Prop           | Type                          | Default  | Description                                                                                                                                                                                               |
| -------------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`        | `string`                      | Required | The name of the row, and of the popover that it opens once the sidebar is collapsed.                                                                                                                      |
| `icon`         | `Readonly<ReactElement>`      | Required | The icon, 20 px whatever its own size. Collapsed, the sidebar shows it alone.                                                                                                                             |
| `defaultOpen`  | `boolean`                     | `false`  | Whether the pages are open at first, when your app does not control them.                                                                                                                                 |
| `open`         | `boolean`                     | —        | Whether the pages are open, when your app controls them. Pass it together with `onOpenChange`. The popover of a collapsed sidebar is not part of it: it opens and closes itself.                          |
| `onOpenChange` | `(open: boolean) => void`     | —        | Called with what `open` should be, when the user opens or closes the pages in place.                                                                                                                      |
| `children`     | `ReactNode`                   | Required | The `SidebarLink`s of the pages, with no icon. They hold no other submenu.                                                                                                                                |
| `className`    | `string`                      | —        | Classes for layout only, on the row.                                                                                                                                                                      |
| `id`           | `string`                      | —        | The `id` of the row. When omitted, the submenu generates one.                                                                                                                                             |
| `ref`          | `Ref<HTMLButtonElement>`      | —        | A ref to the row, a `<button>`.                                                                                                                                                                           |
| `data-*`       | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

### Props of SidebarBody and SidebarFooter

<Props of="SidebarPartProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `ReactNode`                   | Required | The content of the part.                                                                                                                                                                                  |
| `className` | `string`                      | —        | Classes for layout only.                                                                                                                                                                                  |
| `id`        | `string`                      | —        | The `id` of the part's element. When omitted, it has none.                                                                                                                                                |
| `ref`       | `Ref<HTMLDivElement>`         | —        | A ref to the part's element, a `<div>`.                                                                                                                                                                   |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

## Keyboard interactions

| Key               | Action                                                  |
| ----------------- | ------------------------------------------------------- |
| <kbd>Tab</kbd>    | Moves to the next row, as between any links             |
| <kbd>Enter</kbd>  | Follows the link, or opens and closes a submenu         |
| <kbd>Space</kbd>  | Opens and closes a submenu, presses the collapse button |
| <kbd>Escape</kbd> | Closes the popover of a submenu, or the sheet           |

It is a list of links and not a menu, so the arrow keys scroll the page.
The
[ARIA example of a navigation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/)
leaves them optional.

## Accessibility

Accessibility (a11y) of the sidebar:

- **Role and name.** It is a `<nav>` named by `label`. Each group is a
  list, named by the `label` of the group when it has one.
- **The page that is open** has `aria-current="page"`. Mark one link.
- **Collapsed, every row keeps its name.** The words leave the screen and
  not the page, and a tooltip shows them on hover and on focus. A `count`
  is part of the name either way.
- **A submenu** is a button with `aria-expanded`, which controls the pages
  under it. Collapsed, it opens a named dialog beside the row, and
  <kbd>Escape</kbd> returns focus to the row.
- **Focus stays** on the button that collapses the sidebar, which is the
  same element before and after.
- **On a phone** it is a modal dialog, as any [Sheet](sheet.md#accessibility),
  and each row is 44 px tall on a touch screen.
- **Motion and forced colors.** With reduced motion the width changes at
  once. In forced-colors mode the page that is open has the system's
  selection color.

Add a link that skips the sidebar, before it in the page: with many
links, a keyboard user otherwise goes through all of them on each page.
[The frame of an app](../guides/patterns.md#the-frame-of-an-app) has one.

Automated tests cover the names, the keyboard, focus, the sheet, forced
colors, and axe on every state. Not tested with a screen reader.

### Limitations

- **One level under a row.** A submenu holds no other submenu.
- **One breakpoint.** The sidebar becomes a sheet under 768 px, which you
  cannot change.
- **Two widths.** 256 px and 60 px: the user cannot drag its edge.
- **It remembers nothing.** Your app keeps `collapsed` and `open`.
- **No shortcut.** Your app listens for its own.
- **Nothing on a phone before JavaScript loads**
  ([On a phone](#on-a-phone)).

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Parts](../architecture.md#props-or-parts): a sidebar holds the app's own
links. The recipe is `@lynstack/gom-core/sidebar`, and the components
`@lynstack/gom-react/sidebar`.

The column is a `<nav>` with lists of links, which the platform has. A
submenu is Ark UI's Collapsible in place, and its Popover beside a
collapsed sidebar. On a phone the sidebar is the library's Sheet.

Whether the screen is narrow is asked of the browser
(`matchMedia`), which a server cannot do: it renders the column, which the
stylesheet hides under 768 px.

A row is the same element whether the sidebar is collapsed or not, so
focus stays where it was. Its words stay in the page too, and fade: a
screen reader reads the same names either way.

### Size

| What                     | Value                                                |
| ------------------------ | ---------------------------------------------------- |
| Width                    | 256 px, or 60 px collapsed                           |
| Height of a row          | 36 px, or 44 px on a touch screen                    |
| Corner of a row          | 10 px                                                |
| Between two rows         | 2 px                                                 |
| Around the rows          | 12 px                                                |
| The place of an icon     | 28 px, its middle 30 px from the edge of the sidebar |
| An icon, an avatar       | 20 px, 28 px                                         |
| The popover of a submenu | 224 px wide                                          |

The text of a row is 14 px on a 20 px line at weight 500, and 600 on the
page that is open. The name of a group and a count are 12 px.

### Colors

| What                   | Colors                                                           |
| ---------------------- | ---------------------------------------------------------------- |
| The column             | The page's own, with a line in `border` at its end               |
| A row                  | `muted-foreground`                                               |
| A row, hovered or open | `accent-foreground` on `accent`                                  |
| The page that is open  | `primary` on `primary` at 10%, as in [Pagination](pagination.md) |
| The dot of a count     | `primary`                                                        |
| The name of a group    | `muted-foreground`                                               |

### Motion

| What                       | Duration                                                      |
| -------------------------- | ------------------------------------------------------------- |
| It collapses and expands   | 200 ms, `ease-out`, by its width, as the words fade in 100 ms |
| A submenu opens and closes | 200 ms, `ease-out`: its height, as the pages fade             |
| The arrow turns            | 150 ms, `ease-out`                                            |
| The popover, the sheet     | As a [Popover](popover.md) and a [Sheet](sheet.md)            |

It is the only component that animates a width
([Motion](../foundations/motion.md#what-may-change)).

### States

Of the [states](../foundations/states.md), those that apply: hovered,
focused, and the current page. The focus ring is inside the edge of a
row, where the part that scrolls cannot cut it. In forced colors the
current page is in `Highlight`.

### Text

Every word is the app's. The component ships no built-in text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `sidebar/app`, `sidebar/own-button`, and
  `sidebar/actions`, what not to do;
- `sidebar/open-page`, with the current page, a count, stacked accents
  and a name that is too long;
- `sidebar/page-in-submenu`, whose current page is under a row, and
  `sidebar/folded`, the same with the row closed;
- `sidebar/collapsed`, and `sidebar/scrolls`, with more rows than fit.

</Spec>

</Views>
