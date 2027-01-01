"use client";

import { Dialog, DialogFooter } from "@lynstack/gom-react/dialog";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** The two actions, each of which closes the dialog. */
function answers(close: () => void): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close}>Keep it private</Button>
      <Button onClick={close} variant="primary">
        Publish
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
        Publish the voice
      </Button>
      <Dialog
        closeLabel="Close"
        description="Anyone with the link will be able to use Lan's voice."
        onOpenChange={setOpen}
        open={open}
        title="Publish this voice?"
      >
        {answers(close)}
      </Dialog>
    </>
  );
}

export { DialogQuestion };
