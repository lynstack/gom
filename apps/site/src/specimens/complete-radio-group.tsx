"use client";

import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";

/** What a control on the stage does with a change, which none of them gets: nothing. */
function ignore(): void {
  // The stage is inert.
}

/** A radio group with every part that it can show: an option picked, one described, and an error. */
function CompleteRadioGroup(): ReactNode {
  return (
    <div className="grid w-full max-w-80">
      <RadioGroup
        description="You can change this at any time."
        error="This could not be saved."
        label="Who can listen"
        onValueChange={ignore}
        options={[
          { label: "Only me", value: "me" },
          {
            description: "Anyone who has the link listens, with no account.",
            label: "People with the link",
            value: "link",
          },
        ]}
        value="me"
      />
    </div>
  );
}

export { CompleteRadioGroup };
