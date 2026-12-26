"use client";

import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { useState } from "react";

/** Who can listen to a recording. */
type Audience = "everyone" | "link" | "me";

/** A radio group with a label and a description. It is controlled: state holds the selected value, and `onValueChange` updates it. */
function RadioGroupWithDescription(): ReactNode {
  const [audience, setAudience] = useState<Audience>("me");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <RadioGroup
        description="You can change this at any time."
        label="Who can listen"
        onValueChange={setAudience}
        options={[
          { label: "Only me", value: "me" },
          {
            description: "Anyone who has the link listens, with no account.",
            label: "People with the link",
            value: "link",
          },
          { label: "Everyone", value: "everyone" },
        ]}
        value={audience}
      />
    </div>
  );
}

export { RadioGroupWithDescription };
