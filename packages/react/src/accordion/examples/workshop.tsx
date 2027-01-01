"use client";

import {
  Accordion,
  AccordionItem,
  AccordionSwitch,
} from "@lynstack/gom-react/accordion";
import { Button } from "@lynstack/gom-react/button";
import { ClockIcon } from "@lynstack/gom-react/icons/clock";
import { FileIcon } from "@lynstack/gom-react/icons/file";
import { InboxIcon } from "@lynstack/gom-react/icons/inbox";
import type { ReactNode } from "react";
import { TrashIcon } from "@lynstack/gom-react/icons/trash";
import { useState } from "react";

function askToDelete(): void {
  // Your app asks for a confirmation here, then deletes the workshop.
}

/** The row that deletes, and what it opens: what is lost, and the button. */
function deletion(): ReactNode {
  return (
    <AccordionItem
      icon={<TrashIcon />}
      title="Delete the workshop"
      value="delete"
      variant="destructive"
    >
      <p className="text-muted-foreground">
        Its orders, glazes and photos are deleted for good.
      </p>
      <Button
        className="mt-3"
        onClick={askToDelete}
        size="sm"
        variant="destructive"
      >
        Delete
      </Button>
    </AccordionItem>
  );
}

/** Settings of a workshop: one that is on or off in its row, one that is not available yet, and the one that deletes, last. */
function AccordionWorkshop(): ReactNode {
  const [takes, setTakes] = useState(true);
  return (
    <Accordion
      className="w-full max-w-md"
      defaultValue={["hours"]}
      single
      variant="card"
    >
      <AccordionSwitch
        checked={takes}
        description="While it is off, your page says that you are away."
        icon={<InboxIcon />}
        label="Take new orders"
        onCheckedChange={setTakes}
      />
      <AccordionItem
        detail="8 to 17"
        icon={<ClockIcon />}
        title="Opening hours"
        value="hours"
      >
        <p className="text-muted-foreground">Closed on Sunday.</p>
      </AccordionItem>
      <AccordionItem
        detail="Needs a tax number"
        disabled
        icon={<FileIcon />}
        title="Invoices"
        value="invoices"
      >
        <p className="text-muted-foreground">Each order gets an invoice.</p>
      </AccordionItem>
      {deletion()}
    </Accordion>
  );
}

export { AccordionWorkshop };
