"use client";

import { Button } from "@lynstack/gom-react/button";
import { Panel } from "@lynstack/gom-react/panel";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** One field and its button. The panel is controlled, so that your app closes it once the invitation is sent. */
function PanelWithField(): ReactNode {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  return (
    <Panel
      align="end"
      closeLabel="Close"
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
    </Panel>
  );
}

export { PanelWithField };
