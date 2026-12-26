"use client";

import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** One field and its button. The popover is controlled, so that your app closes it once the invitation is sent. */
function PopoverWithField(): ReactNode {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  return (
    <Popover
      description="They can listen, and cannot change it."
      onOpenChange={setOpen}
      open={open}
      title="Share the voice"
      trigger={<Button variant="outline">Share</Button>}
    >
      <TextField label="Their email" onValueChange={setEmail} value={email} />
      <Button
        className="self-end"
        onClick={() => {
          setOpen(false);
        }}
        variant="primary"
      >
        Send the invitation
      </Button>
    </Popover>
  );
}

export { PopoverWithField };
