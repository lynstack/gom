"use client";

import { Accordion, AccordionItem } from "@lynstack/gom-react/accordion";
import { Button } from "@lynstack/gom-react/button";
import { ClockIcon } from "@lynstack/gom-react/icons/clock";
import { LockIcon } from "@lynstack/gom-react/icons/lock";
import type { ReactNode } from "react";
import { useState } from "react";

/** The days that a link lasts at first, and what a press adds. */
const OPENS_WITH = 7;
const MORE = 7;

/** Rows of settings in a card, one open at a time: each says its state at the end of the row, so that it is read without opening it. */
function AccordionSettings(): ReactNode {
  const [open, setOpen] = useState<readonly string[]>(["expiry"]);
  const [days, setDays] = useState(OPENS_WITH);
  return (
    <Accordion
      className="w-full max-w-md"
      onValueChange={setOpen}
      single
      value={open}
      variant="card"
    >
      <AccordionItem
        detail="Off"
        icon={<LockIcon />}
        title="Encryption"
        value="encryption"
      >
        <p className="text-muted-foreground">
          Choose a passphrase before you send the link.
        </p>
      </AccordionItem>
      <AccordionItem
        detail={`${days} days left`}
        icon={<ClockIcon />}
        title="Expiry"
        value="expiry"
      >
        <p className="text-muted-foreground">
          The recording is deleted when its time is up.
        </p>
        <Button
          className="mt-3"
          onClick={() => {
            setDays(days + MORE);
          }}
          size="sm"
        >
          Add 7 days
        </Button>
      </AccordionItem>
    </Accordion>
  );
}

export { AccordionSettings };
