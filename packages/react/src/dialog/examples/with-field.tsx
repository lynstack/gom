"use client";

import { Dialog, DialogBody, DialogFooter } from "@lynstack/gom-react/dialog";
import { useRef, useState } from "react";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";

/** The two actions, each of which closes the dialog. */
function answers(close: () => void): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close}>Cancel</Button>
      <Button onClick={close} variant="primary">
        Save
      </Button>
    </DialogFooter>
  );
}

/** A dialog that asks for one value moves focus to its field when it opens, with `initialFocus`. */
function DialogWithField(): ReactNode {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Lan's voice");
  const input = useRef<HTMLInputElement>(null);
  const close = (): void => {
    setOpen(false);
  };
  const field = (
    <TextField
      label="Voice name"
      onValueChange={setName}
      ref={input}
      value={name}
    />
  );
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Rename the voice
      </Button>
      <Dialog
        closeLabel="Close"
        description="This name shows in your list of voices."
        initialFocus={() => input.current}
        onOpenChange={setOpen}
        open={open}
        title="Rename the voice"
      >
        <DialogBody>{field}</DialogBody>
        {answers(close)}
      </Dialog>
    </>
  );
}

export { DialogWithField };
