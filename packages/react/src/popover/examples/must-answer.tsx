"use client";

import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";
import { useState } from "react";

/** What not to do: a question that must be answered, in a popover. A click outside the popover closes it, with no answer. */
function PopoverMustAnswer(): ReactNode {
  const [open, setOpen] = useState(false);
  const close = (): void => {
    setOpen(false);
  };
  return (
    <Popover
      description="Lan’s voice and everything read in it will be deleted forever."
      onOpenChange={setOpen}
      open={open}
      title="Delete this voice?"
      trigger={<Button variant="destructive">Delete the voice</Button>}
    >
      <div className="flex justify-end gap-2">
        <Button onClick={close}>Cancel</Button>
        <Button onClick={close} variant="destructive">
          Delete forever
        </Button>
      </div>
    </Popover>
  );
}

export { PopoverMustAnswer };
