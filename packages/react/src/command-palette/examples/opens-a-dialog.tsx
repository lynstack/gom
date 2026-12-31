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
