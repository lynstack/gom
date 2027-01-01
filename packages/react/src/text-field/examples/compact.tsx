"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** The plans a list can be filtered by. */
const PLANS = [
  { label: "Every plan", value: "every" },
  { label: "Free", value: "free" },
  { label: "Team", value: "team" },
] as const;

/** A row of filters over a list. Every control in it has the same size, `compact`. */
function TextFieldCompact(): ReactNode {
  const [city, setCity] = useState("");
  const [plan, setPlan] = useState<"every" | "free" | "team">("every");
  return (
    <div className="flex w-full max-w-md items-end gap-2">
      <TextField
        className="min-w-0 flex-1"
        label="City"
        onValueChange={setCity}
        placeholder="Hanoi"
        size="compact"
        value={city}
      />
      <Select
        className="min-w-0 flex-1"
        label="Plan"
        onValueChange={setPlan}
        options={PLANS}
        size="compact"
        value={plan}
      />
      <Button size="compact">Apply</Button>
    </div>
  );
}

export { TextFieldCompact };
