"use client";

import { Sheet, SheetBody, SheetFooter } from "@lynstack/gom-react/sheet";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

const VOICES = [
  "Lan's voice",
  "Southern voice",
  "News voice",
  "Storytelling voice",
];

/** The voices to choose from, one per row. */
function voices(): ReactNode {
  return (
    <SheetBody>
      <ul className="divide-y divide-border">
        {VOICES.map((voice: string) => (
          <li className="py-3 font-medium" key={voice}>
            {voice}
          </li>
        ))}
      </ul>
    </SheetBody>
  );
}

/** The one action, full width, which closes the sheet. */
function action(close: () => void): ReactNode {
  return (
    <SheetFooter>
      <Button className="flex-1" onClick={close} variant="primary">
        Add a new voice
      </Button>
    </SheetFooter>
  );
}

/** A list to choose from, above one full-width action. */
function SheetList(): ReactNode {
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
        Choose a voice
      </Button>
      <Sheet
        closeLabel="Close"
        onOpenChange={setOpen}
        open={open}
        title="Choose a voice"
      >
        {voices()}
        {action(close)}
      </Sheet>
    </>
  );
}

export { SheetList };
