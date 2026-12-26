"use client";

import { Dialog, DialogFooter } from "@lynstack/gom-react/dialog";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** The two actions, neither of which says what it does. */
function answers(close: () => void): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close}>Cancel</Button>
      <Button onClick={close} variant="primary">
        OK
      </Button>
    </DialogFooter>
  );
}

/** What not to do: a confirmation whose actions are "OK" and "Cancel". The user must read the question again to know what each does. */
function DialogVagueActions(): ReactNode {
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
        Remove the voice
      </Button>
      <Dialog
        closeLabel="Close"
        description="Lan's voice and everything read in it will be deleted forever."
        onOpenChange={setOpen}
        open={open}
        title="Are you sure?"
      >
        {answers(close)}
      </Dialog>
    </>
  );
}

export { DialogVagueActions };
