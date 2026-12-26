"use client";

import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";

function select(): void {
  // Nothing can be selected while the voices load.
}

/** A select whose options are still being fetched: it is in the loading state, and its placeholder says what it waits for. */
function SelectBusy(): ReactNode {
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Select
        busy
        label="Voice"
        onValueChange={select}
        options={[]}
        placeholder="Loading voices…"
        value={undefined}
      />
    </div>
  );
}

export { SelectBusy };
