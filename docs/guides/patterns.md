# Patterns

What most apps build from the components, each in complete files: the
frame of an app, a confirmation, deleting the selected rows, a form in a
sheet, a toast after a save, and an empty state.

## The frame of an app

What stays around every page: a [Sidebar](../components/sidebar.md), the
header that opens it on a phone, a link that skips it, the account menu
and the one `Toaster`. This is how it goes in Next.js.

The layout reads on the server whether the user left the sidebar
collapsed, so the page comes with the right width. `app/layout.tsx`, with
the fonts and the script of
[Installation](../start/installation.md#4-load-the-font-and-set-up-the-document):

```tsx
import "./globals.css";

import type { ReactNode } from "react";
import { Toaster } from "@lynstack/gom-react/toast";
import { cookies } from "next/headers";

import { AppFrame } from "./app-frame.tsx";

export default async function RootLayout(props: { children: ReactNode }) {
  const sidebar = (await cookies()).get("sidebar")?.value;

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppFrame defaultCollapsed={sidebar === "collapsed"}>
          {props.children}
        </AppFrame>
        <Toaster
          clearLabel="Clear all"
          closeLabel="Close"
          label="Notifications"
        />
      </body>
    </html>
  );
}
```

`app/app-frame.tsx`:

```tsx
"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import {
  Sidebar,
  SidebarBody,
  SidebarButton,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarLink,
} from "@lynstack/gom-react/sidebar";
import { usePathname, useRouter } from "next/navigation";
import { Avatar } from "@lynstack/gom-react/avatar";
import { FileIcon } from "@lynstack/gom-react/icons/file";
import { FlameIcon } from "@lynstack/gom-react/icons/flame";
import { IconButton } from "@lynstack/gom-react/icon-button";
import { InboxIcon } from "@lynstack/gom-react/icons/inbox";
import { MenuIcon } from "@lynstack/gom-react/icons/menu";
import type { ReactNode } from "react";
import { useState } from "react";

const PAGES = [
  { href: "/inbox", icon: <InboxIcon />, name: "Inbox" },
  { href: "/orders", icon: <FileIcon />, name: "Orders" },
];
const YEAR_SECONDS = 31_536_000;

/** Keeps the width of the sidebar for the next page that the server renders. */
function remember(collapsed: boolean): void {
  const value = collapsed ? "collapsed" : "expanded";
  document.cookie = `sidebar=${value}; path=/; max-age=${YEAR_SECONDS}; samesite=lax`;
}

export function AppFrame(props: {
  children: ReactNode;
  defaultCollapsed: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(props.defaultCollapsed);
  const [open, setOpen] = useState(false);

  function go(href: string): void {
    setOpen(false);
    router.push(href);
  }

  return (
    <div className="flex min-h-dvh">
      <a
        className="fixed start-3 top-3 z-50 -translate-y-20 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus-visible:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        href="#content"
      >
        Skip to the content
      </a>
      <Sidebar
        className="sticky top-0 h-dvh"
        closeLabel="Close"
        collapseLabel="Collapse"
        collapsed={collapsed}
        expandLabel="Expand"
        label="Studio"
        onCollapsedChange={(next) => {
          setCollapsed(next);
          remember(next);
        }}
        onOpenChange={setOpen}
        open={open}
      >
        <SidebarHeader icon={<FlameIcon className="size-6 text-primary" />}>
          Studio
        </SidebarHeader>
        <SidebarBody>
          <SidebarGroup>
            {PAGES.map((page) => (
              <SidebarLink
                current={pathname.startsWith(page.href)}
                href={page.href}
                icon={page.icon}
                key={page.href}
                onFollow={go}
              >
                {page.name}
              </SidebarLink>
            ))}
          </SidebarGroup>
        </SidebarBody>
        <SidebarFooter>
          <Menu
            trigger={
              <SidebarButton icon={<Avatar identity={2} initials="LN" />}>
                Linh Nguyen
              </SidebarButton>
            }
          >
            <MenuItem
              onSelect={() => {
                go("/settings");
              }}
            >
              Settings
            </MenuItem>
          </Menu>
        </SidebarFooter>
      </Sidebar>
      <div className="min-w-0 flex-1">
        <header className="flex items-center gap-2 border-b border-border p-2 md:hidden">
          <IconButton
            label="Open the menu"
            onClick={() => {
              setOpen(true);
            }}
          >
            <MenuIcon className="size-5" />
          </IconButton>
          <span className="font-semibold">Studio</span>
        </header>
        <main className="p-4 outline-none md:p-6" id="content" tabIndex={-1}>
          {props.children}
        </main>
      </div>
    </div>
  );
}
```

- The link that skips the sidebar is the first stop of
  <kbd>Tab</kbd>, and is in sight only while it has focus. `tabIndex={-1}`
  on `<main>` lets it take focus from the link.
- `min-w-0` lets the content be narrower than what it holds, so that a
  wide table scrolls inside itself and not with the page.
- A `SidebarLink` closes the sheet of a phone by itself. An item of the
  account menu does not, so `go` closes it.
- A cookie read in the layout makes Next.js render every page on each
  request. If yours are static, leave `defaultCollapsed` out and start
  from `false`. With Cache Components, read the cookie inside a
  `<Suspense>`.
- With another router, pass its function for a new address to `onFollow`.
  Without `onFollow`, a link loads the page.

## Confirm a destructive action

A question that must be answered before something is deleted is an alert
dialog: a [Dialog](../components/dialog.md) with `role="alertdialog"`.
Two props go with it. `closeOnOutsideClick={false}`, so a stray click
beside it answers nothing. And `initialFocus` on the least destructive
action, so a key already on its way down deletes nothing.

```tsx
"use client";

import { Dialog, DialogBody, DialogFooter } from "@lynstack/gom-react/dialog";
import { useRef, useState } from "react";
import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";

export function DeleteProject(props: { onDelete: () => Promise<void> }) {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [failed, setFailed] = useState(false);
  const cancel = useRef<HTMLButtonElement>(null);

  async function confirm(): Promise<void> {
    setDeleting(true);
    setFailed(false);
    try {
      await props.onDelete();
      setOpen(false);
    } catch {
      setFailed(true);
      // Opens it again if the user closed it in the meantime.
      setOpen(true);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <Button
        onClick={() => {
          setFailed(false);
          setOpen(true);
        }}
        variant="destructive-ghost"
      >
        Delete project
      </Button>
      <Dialog
        closeLabel="Close"
        closeOnOutsideClick={false}
        description="Its files and its history are deleted with it. This cannot be undone."
        initialFocus={() => cancel.current}
        onOpenChange={setOpen}
        open={open}
        role="alertdialog"
        size="sm"
        title="Delete this project?"
      >
        {failed && (
          <DialogBody>
            <Banner announce="assertive" variant="destructive">
              The project is not deleted. Check your connection and try again.
            </Banner>
          </DialogBody>
        )}
        <DialogFooter>
          <Button
            onClick={() => {
              setOpen(false);
            }}
            ref={cancel}
          >
            Keep project
          </Button>
          <Button
            busy={deleting}
            onClick={() => {
              void confirm();
            }}
            variant="destructive"
          >
            {deleting ? "Deleting…" : "Delete project"}
          </Button>
        </DialogFooter>
      </Dialog>
    </>
  );
}
```

- Name each action for what it does ("Delete project", "Keep project"),
  not "OK" and "Cancel".
- When the request fails, the dialog stays open and says so. `finally`
  ends the loading state either way: without it, a failure leaves the
  button busy for good.
- The loading state (`busy`) keeps focus on the button while the request
  runs, and ignores a second click.
- <kbd>Esc</kbd> and the close button still close it, while the request
  runs too. A failure then opens it again, so that it is never missed.
  When it closes, focus returns to the button that opened it.

Where the action can be undone, skip the question: do it, and offer
Undo in a [toast](#say-that-a-save-worked).

## Delete the selected rows

To delete what the user selected in a
[DataTable](../components/data-table.md#selecting-rows), ask first, in
the same alert dialog. The columns and the words are those of
[its page](../components/data-table.md#words).

```tsx
"use client";

import { COLUMNS, FIRST } from "./orders.ts";
import {
  DataTable,
  NOTHING_SELECTED,
  queryRows,
  selectedRows,
} from "@lynstack/gom-react/data-table";
import { Dialog, DialogBody, DialogFooter } from "@lynstack/gom-react/dialog";
import { useRef, useState } from "react";
import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import type { DataTableSelection } from "@lynstack/gom-react/data-table";
import type { Order } from "./orders.ts";
import { WORDS } from "./words.ts";
import { toast } from "@lynstack/gom-react/toast";

const idOf = (order: Order): string => order.id;

function countOf(ids: readonly string[]): string {
  return ids.length === 1 ? "1 order" : `${ids.length} orders`;
}

export function Orders(props: {
  onDelete: (ids: readonly string[]) => Promise<void>;
  orders: readonly Order[];
}) {
  const [orders, setOrders] = useState(props.orders);
  const [query, setQuery] = useState(FIRST);
  const [selected, setSelected] =
    useState<DataTableSelection>(NOTHING_SELECTED);
  const [asked, setAsked] = useState<readonly string[]>([]);
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [failed, setFailed] = useState(false);
  const cancel = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const deleted = useRef(false);
  const { rowCount, rows } = queryRows(orders, COLUMNS, query);

  function ask(selection: DataTableSelection): void {
    const rowsAsked = selectedRows(orders, {
      columns: COLUMNS,
      rowId: idOf,
      selection,
    });
    setAsked(rowsAsked.map(idOf));
    deleted.current = false;
    setFailed(false);
    setOpen(true);
  }

  async function remove(): Promise<void> {
    setDeleting(true);
    setFailed(false);
    try {
      await props.onDelete(asked);
      const left = orders.filter((order) => !asked.includes(order.id));
      const matching = queryRows(left, COLUMNS, query).rowCount;
      const lastPage = Math.max(1, Math.ceil(matching / query.pageSize));
      setOrders(left);
      setQuery({ ...query, page: Math.min(query.page, lastPage) });
      setSelected(NOTHING_SELECTED);
      deleted.current = true;
      setOpen(false);
      toast({ title: `Deleted ${countOf(asked)}`, variant: "success" });
    } catch {
      setFailed(true);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <h1
        className="mb-4 text-xl font-semibold outline-none"
        ref={heading}
        tabIndex={-1}
      >
        Orders
      </h1>
      <DataTable
        bulkActions={(selection) => (
          <Button
            onClick={() => {
              ask(selection);
            }}
            size="sm"
            variant="destructive"
          >
            Delete
          </Button>
        )}
        columns={COLUMNS}
        empty="No order matches."
        label="Orders"
        onQueryChange={setQuery}
        onSelectedChange={setSelected}
        query={query}
        rowCount={rowCount}
        rowId={idOf}
        rowName={(order) => `${order.customer}, ${order.item}`}
        rows={rows}
        selectAll="matching"
        selected={selected}
        words={WORDS}
      />
      <Dialog
        closeLabel="Close"
        closeOnOutsideClick={false}
        description="This cannot be undone."
        finalFocus={() => (deleted.current ? heading.current : null)}
        initialFocus={() => cancel.current}
        onOpenChange={(next) => {
          if (!deleting) {
            setOpen(next);
          }
        }}
        open={open}
        role="alertdialog"
        title={`Delete ${countOf(asked)}?`}
      >
        {failed && (
          <DialogBody>
            <Banner announce="assertive" variant="destructive">
              The orders were not deleted. Check your connection and try again.
            </Banner>
          </DialogBody>
        )}
        <DialogFooter>
          <Button
            disabled={deleting}
            onClick={() => {
              setOpen(false);
            }}
            ref={cancel}
          >
            Keep them
          </Button>
          <Button
            busy={deleting}
            onClick={() => {
              void remove();
            }}
            variant="destructive"
          >
            {deleting ? "Deleting…" : `Delete ${countOf(asked)}`}
          </Button>
        </DialogFooter>
      </Dialog>
    </>
  );
}
```

- **The dialog stands beside the table**, not in `bulkActions`: the bar
  leaves the page with the selection, and would take the dialog with it.
- **Focus goes to the heading** once the rows are gone, since the button
  that opened the dialog is gone too. When the user keeps them,
  `finalFocus` returns `null`, and focus goes back to that button.
- **The page steps back** when the last one has no rows left. Without
  that, the table says so, and offers a button to the last page.
- **The dialog stays open while the request runs**, so that the user
  cannot change the selection under it, and sees a failure.
- With rows on a server, send it the `selection` and its count in place
  of the ids, and load the page again
  ([Selecting rows](../components/data-table.md#selecting-rows)).

## A form in a sheet

A [Sheet](../components/sheet.md) suits a short task on a phone: one or
two fields and one action. The body scrolls and the footer stays in
reach, so the submit button lives in the footer and names the form with
the `form` attribute.

```tsx
"use client";

import type { SyntheticEvent } from "react";
import { Sheet, SheetBody, SheetFooter } from "@lynstack/gom-react/sheet";
import { useId, useRef, useState } from "react";
import { Button } from "@lynstack/gom-react/button";
import { TextField } from "@lynstack/gom-react/text-field";

export function RenameProject(props: {
  name: string;
  onRename: (name: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const form = useId();
  const input = useRef<HTMLInputElement>(null);

  function rename(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get("name");
    if (typeof name === "string") {
      props.onRename(name);
    }
    setOpen(false);
  }

  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Rename
      </Button>
      <Sheet
        closeLabel="Close"
        closeOnOutsideClick={false}
        initialFocus={() => input.current}
        onOpenChange={setOpen}
        open={open}
        title="Rename project"
      >
        <SheetBody>
          <form id={form} onSubmit={rename}>
            <TextField
              defaultValue={props.name}
              label="Name"
              name="name"
              ref={input}
              required
            />
          </form>
        </SheetBody>
        <SheetFooter>
          <Button
            className="flex-1"
            form={form}
            type="submit"
            variant="primary"
          >
            Save
          </Button>
        </SheetFooter>
      </Sheet>
    </>
  );
}
```

- `initialFocus` puts the cursor in the field as the sheet opens.
- `closeOnOutsideClick={false}` keeps what the user typed when they tap
  beside the sheet. <kbd>Esc</kbd> and the close button still close it.
- The field is uncontrolled, so it starts from `defaultValue` each time
  the sheet opens: the sheet's content unmounts when it closes.
- A long form belongs on a page of its own, or in a
  [Dialog](../components/dialog.md) on a wide screen.

[Forms](forms.md) covers validation and errors.

## Say that a save worked

A [Toast](../components/toast.md) confirms something that happened
without taking focus. Your layout mounts one `Toaster`
([Installation](../start/installation.md#4-load-the-font-and-set-up-the-document));
any client code then calls `toast()`.

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { toast } from "@lynstack/gom-react/toast";
import { useState } from "react";

export function SaveButton(props: { onSave: () => Promise<void> }) {
  const [saving, setSaving] = useState(false);

  async function save(): Promise<void> {
    setSaving(true);
    try {
      await props.onSave();
      toast({ title: "Changes saved", variant: "success" });
    } catch {
      toast({
        action: {
          label: "Try again",
          onClick: () => {
            void save();
          },
        },
        description: "Check your connection.",
        title: "Couldn't save",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Button
      busy={saving}
      onClick={() => {
        void save();
      }}
      variant="primary"
    >
      {saving ? "Saving…" : "Save"}
    </Button>
  );
}
```

- A toast leaves by itself, so it holds nothing the user must read to go
  on. An error they must act on, or one that belongs to a field, stays
  in the page: a [Banner](../components/banner.md), or the field's
  `error`.
- A toast is announced to screen readers. Do not also call `announce()`
  for the same message.

## An empty state

For a list or a section with nothing in it yet, say what will be there
and offer the first action. There is no component for it: compose a
[Card](../components/card.md), a heading at the level your page needs,
and a button.

```tsx
import { Card } from "@lynstack/gom-react/card";
import { buttonRecipe } from "@lynstack/gom-react/button";

export function NoProjects() {
  return (
    <Card
      className="grid justify-items-center gap-3 px-4 py-10 text-center"
      padding="none"
    >
      <h2 className="font-semibold">No projects yet</h2>
      <p className="max-w-xs text-sm text-muted-foreground">
        A project holds your files and the people you share them with.
      </p>
      <a className={buttonRecipe({ variant: "primary" })} href="/projects/new">
        New project
      </a>
    </Card>
  );
}
```

- `padding="none"` leaves the padding to your own classes: a
  `className` adds to what the card sets, and does not override it
  ([Styling](styling.md)).
- While the list loads, show a
  [Skeleton](../components/skeleton.md) in its place, not the empty
  state.

When the whole page has nothing to show (not found, no access, failed to
load), use a [StatusScreen](../components/status-screen.md): it renders
the page's `<h1>` and receives focus.
