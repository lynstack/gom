"use client";

import { Sheet, SheetBody } from "@lynstack/gom-react/sheet";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** How many changes the history has: more than a screen holds. */
const CHANGES = 30;

/** Each change, the newest first. */
function changes(): ReactNode {
  return Array.from({ length: CHANGES }, (_none: unknown, at: number) => (
    <p key={at}>Version {CHANGES - at}</p>
  ));
}

/** A list taller than the sheet may be: the body scrolls, and the title stays in sight. */
function SheetLongList(): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Show the history
      </Button>
      <Sheet
        closeLabel="Close"
        onOpenChange={setOpen}
        open={open}
        title="History"
      >
        <SheetBody className="grid gap-3">{changes()}</SheetBody>
      </Sheet>
    </>
  );
}

export { SheetLongList };
