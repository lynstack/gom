"use client";

import { Combobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";

function select(): void {
  // Nothing can be selected while the last choice is saved.
}

/** A combobox in the loading state: its selection is being saved, and the description says so. */
function ComboboxSaving(): ReactNode {
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Combobox
        busy
        description="Saving…"
        emptyText="No city found"
        label="City"
        onValueChange={select}
        options={[
          { label: "Hà Nội", value: "ha-noi" },
          { label: "Huế", value: "hue" },
        ]}
        resultsText={(count: number) => `${count} cities found`}
        value="hue"
      />
    </div>
  );
}

export { ComboboxSaving };
