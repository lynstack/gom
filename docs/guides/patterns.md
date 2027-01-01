# Patterns

Four things most apps build from the components, each as a complete
file: a confirmation, a form in a sheet, a toast after a save, and an
empty state.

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
- <kbd>Esc</kbd> and the close button still close it. When it closes,
  focus returns to the button that opened it.

Where the action can be undone, skip the question: do it, and offer
Undo in a [toast](#say-that-a-save-worked).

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
