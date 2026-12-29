"use client";

import { Dialog, DialogBody, DialogFooter } from "@lynstack/gom-react/dialog";
import { Button } from "@lynstack/gom-react/button";
import type { DialogSize } from "@lynstack/gom-react/dialog";
import type { ReactNode } from "react";
import { useState } from "react";

/** Each size, with the label of the button that opens a dialog of that size. */
const SIZES: readonly (readonly [DialogSize, string])[] = [
  ["sm", "Small"],
  ["md", "Medium"],
  ["lg", "Large"],
];

/** The one action, which closes the dialog. */
function answer(close: () => void): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close} variant="primary">
        Done
      </Button>
    </DialogFooter>
  );
}

/** A dialog at each size: `sm` for a confirmation, `md` for a short form, `lg` for content that needs room. */
function DialogSizes(): ReactNode {
  const [open, setOpen] = useState(false);
  // Apart from `open`, so that the dialog keeps its size while it fades out.
  const [size, setSize] = useState<DialogSize>("sm");
  const close = (): void => {
    setOpen(false);
  };
  return (
    <div className="flex flex-wrap gap-2">
      {SIZES.map(([one, words]: readonly [DialogSize, string]) => (
        <Button
          key={one}
          onClick={() => {
            setSize(one);
            setOpen(true);
          }}
        >
          {words}
        </Button>
      ))}
      <Dialog
        closeLabel="Close"
        onOpenChange={setOpen}
        open={open}
        size={size}
        title="Saved voices"
      >
        <DialogBody>
          Each voice is saved with the name you give it, the sentences you read
          aloud and the date you made it.
        </DialogBody>
        {answer(close)}
      </Dialog>
    </div>
  );
}

export { DialogSizes };
