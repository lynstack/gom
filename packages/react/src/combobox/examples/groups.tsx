"use client";

import { Combobox } from "@lynstack/gom-react/combobox";
import type { ComboboxOptionGroup } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** A voice that reads. */
type Voice = "ava" | "lan" | "minh" | "sam" | "tam";

/** The voices, each under the language it reads in. The last Vietnamese one is disabled. */
const VOICES: readonly ComboboxOptionGroup<Voice>[] = [
  {
    label: "Tiếng Việt",
    options: [
      { description: "Northern, calm", label: "Lan", value: "lan" },
      { description: "Southern, warm", label: "Minh", value: "minh" },
      {
        description: "Central, not available",
        disabled: true,
        label: "Tâm",
        value: "tam",
      },
    ],
  },
  {
    label: "English",
    options: [
      { description: "American, bright", label: "Ava", value: "ava" },
      { description: "British, slow", label: "Sam", value: "sam" },
    ],
  },
];

/** Options in two groups, each with a description. A group shows while one of its options matches. */
function ComboboxGroups(): ReactNode {
  const [voice, setVoice] = useState<Voice>("lan");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Combobox
        emptyText="No voice found"
        label="Voice"
        onValueChange={setVoice}
        options={VOICES}
        resultsText={(count: number) => `${count} voices found`}
        value={voice}
      />
    </div>
  );
}

export { ComboboxGroups };
