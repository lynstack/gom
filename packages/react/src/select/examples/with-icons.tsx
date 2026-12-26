"use client";

import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import { useState } from "react";

/** A person who speaks in a recording. */
type Speaker = "ava" | "lan" | "minh" | "sam" | "tam";

/** A dot in the color that tells one speaker from another, 16 px. The label of its option names it. */
function dot(color: string): ReactNode {
  return (
    <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 16 16">
      <circle className={color} cx="8" cy="8" fill="currentColor" r="5" />
    </svg>
  );
}

/** Options with an icon each: the dot of a speaker shows in the list, and in the trigger for the selected one. */
function SelectWithIcons(): ReactNode {
  const [speaker, setSpeaker] = useState<Speaker>("minh");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Select
        label="Speaker"
        onValueChange={setSpeaker}
        options={[
          { icon: dot("text-identity-1"), label: "Lan", value: "lan" },
          { icon: dot("text-identity-2"), label: "Minh", value: "minh" },
          { icon: dot("text-identity-3"), label: "Tâm", value: "tam" },
          { icon: dot("text-identity-4"), label: "Ava", value: "ava" },
          { icon: dot("text-identity-5"), label: "Sam", value: "sam" },
        ]}
        value={speaker}
      />
    </div>
  );
}

export { SelectWithIcons };
