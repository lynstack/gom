"use client";

import { Dialog, DialogFooter } from "@lynstack/gom-react/dialog";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** The two actions, each of which closes the dialog. */
function answers(close: () => void): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close}>Cancel</Button>
      <Button onClick={close} variant="destructive">
        Delete forever
      </Button>
    </DialogFooter>
  );
}

/** A confirmation: a title, a description and two actions, with no body. */
function DialogQuestion(): ReactNode {
  const [open, setOpen] = useState(false);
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
        Delete the voice
      </Button>
      <Dialog
        closeLabel="Close"
        description="Lan's voice and everything read in it will be deleted forever."
        onOpenChange={setOpen}
        open={open}
        title="Delete this voice?"
      >
        {answers(close)}
      </Dialog>
    </>
  );
}

export { DialogQuestion };
