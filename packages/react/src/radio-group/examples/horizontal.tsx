"use client";

import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { useState } from "react";

/** Whose voice a recording is. */
type Owner = "mine" | "theirs";

/** Options in a row, as a list and as cards: for a few short options. */
function RadioGroupHorizontal(): ReactNode {
  const [owner, setOwner] = useState<Owner>("mine");
  const [speaker, setSpeaker] = useState<Owner>("mine");
  return (
    <div className="grid w-full max-w-md gap-6">
      <RadioGroup
        label="Whose voice is this"
        onValueChange={setOwner}
        options={[
          { label: "Mine", value: "mine" },
          { label: "Someone else's", value: "theirs" },
        ]}
        orientation="horizontal"
        value={owner}
      />
      <RadioGroup
        label="Who speaks in it"
        onValueChange={setSpeaker}
        options={[
          { description: "I recorded myself.", label: "Me", value: "mine" },
          {
            description: "They agreed to it.",
            label: "Someone else",
            value: "theirs",
          },
        ]}
        orientation="horizontal"
        value={speaker}
        variant="card"
      />
    </div>
  );
}

export { RadioGroupHorizontal };
