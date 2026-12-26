"use client";

import { CheckboxGroup } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

/** What people with the link may do. */
type Right = "change" | "download" | "listen";

/** A checkbox group with one disabled option. */
function CheckboxDisabled(): ReactNode {
  const [rights, setRights] = useState<Right[]>(["listen"]);
  return (
    <div className="grid w-full max-w-80">
      <CheckboxGroup
        label="People with the link can"
        onValueChange={setRights}
        options={[
          { label: "Listen", value: "listen" },
          { label: "Download", value: "download" },
          {
            description: "Only on the Team plan.",
            disabled: true,
            label: "Change it",
            value: "change",
          },
        ]}
        value={rights}
      />
    </div>
  );
}

export { CheckboxDisabled };
