"use client";

import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import { useState } from "react";

/** A voice that reads. */
type Voice = "ava" | "lan" | "minh" | "sam" | "tam";

/** Options in two groups, each under the language its voices read in. The last Vietnamese voice is disabled. */
function SelectGroups(): ReactNode {
  const [voice, setVoice] = useState<Voice>("lan");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Select
        label="Voice"
        onValueChange={setVoice}
        options={[
          {
            label: "Tiếng Việt",
            options: [
              { label: "Lan", value: "lan" },
              { label: "Minh", value: "minh" },
              { disabled: true, label: "Tâm", value: "tam" },
            ],
          },
          {
            label: "English",
            options: [
              { label: "Ava", value: "ava" },
              { label: "Sam", value: "sam" },
            ],
          },
        ]}
        value={voice}
      />
    </div>
  );
}

export { SelectGroups };
