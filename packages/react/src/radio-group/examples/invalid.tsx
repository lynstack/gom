"use client";

import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { useState } from "react";

/** Who can listen to a recording. */
type Audience = "everyone" | "link" | "me";

/** A group with nothing selected yet, which is invalid while it has an `error`: here, until the user selects an option. */
function RadioGroupInvalid(): ReactNode {
  const [audience, setAudience] = useState<Audience>();
  return (
    <div className="grid w-full max-w-80 gap-4">
      <RadioGroup
        error={audience === undefined ? "Choose who can listen." : undefined}
        label="Who can listen"
        onValueChange={setAudience}
        options={[
          { label: "Only me", value: "me" },
          { label: "People with the link", value: "link" },
          { label: "Everyone", value: "everyone" },
        ]}
        value={audience}
      />
    </div>
  );
}

export { RadioGroupInvalid };
