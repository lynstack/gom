"use client";

import { Dialog, DialogBody, DialogFooter } from "@lynstack/gom-react/dialog";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** Enough paragraphs to be taller than any viewport. */
const PARAGRAPHS = 12;

/** The terms: text only, in a body that scrolls. */
function terms(): ReactNode {
  return (
    <DialogBody className="grid gap-3">
      {Array.from({ length: PARAGRAPHS }, (_paragraph: unknown, at: number) => (
        <p key={at}>
          Each voice is saved with the name you give it, the sentences you read
          aloud and the date you made it. You can rename or delete a voice at
          any time.
        </p>
      ))}
    </DialogBody>
  );
}

/** The one action, which closes the dialog. */
function answer(close: () => void): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close} variant="primary">
        I agree
      </Button>
    </DialogFooter>
  );
}

/** A body taller than the viewport scrolls, while the header and the footer stay in place. */
function DialogLongBody(): ReactNode {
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
        Read the terms
      </Button>
      <Dialog
        closeLabel="Close"
        onOpenChange={setOpen}
        open={open}
        title="Terms for saved voices"
      >
        {terms()}
        {answer(close)}
      </Dialog>
    </>
  );
}

export { DialogLongBody };
