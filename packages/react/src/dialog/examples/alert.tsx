"use client";

import { Dialog, DialogFooter } from "@lynstack/gom-react/dialog";
import type { ReactNode, RefObject } from "react";
import { useRef, useState } from "react";
import { Button } from "@lynstack/gom-react/button";

/** The two actions, each of which closes the dialog. The one that keeps the account receives focus. */
function answers(
  close: () => void,
  keep: RefObject<HTMLButtonElement | null>,
): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close} ref={keep}>
        Keep the account
      </Button>
      <Button onClick={close} variant="destructive">
        Delete forever
      </Button>
    </DialogFooter>
  );
}

/**
 * A confirmation that interrupts and must be answered: an alert dialog,
 * which a click on the backdrop does not close, and which opens with
 * focus on the action that destroys nothing.
 */
function DialogAlert(): ReactNode {
  const [open, setOpen] = useState(false);
  const keep = useRef<HTMLButtonElement>(null);
  const close = (): void => {
    setOpen(false);
  };
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Delete the account
      </Button>
      <Dialog
        closeLabel="Close"
        closeOnOutsideClick={false}
        description="Every voice you saved will be deleted with it. This cannot be undone."
        initialFocus={() => keep.current}
        onOpenChange={setOpen}
        open={open}
        role="alertdialog"
        title="Delete your account?"
      >
        {answers(close, keep)}
      </Dialog>
    </>
  );
}

export { DialogAlert };
