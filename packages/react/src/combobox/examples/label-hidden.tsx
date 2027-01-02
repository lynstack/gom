"use client";

import { Combobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** A combobox whose label is hidden: the heading above it says "City", so the label has that same text for screen readers. */
function ComboboxLabelHidden(): ReactNode {
  const [city, setCity] = useState<string>();
  return (
    <div className="grid w-full max-w-80 gap-3">
      <h3 className="text-lg/7 font-semibold">City</h3>
      <Combobox
        emptyText="No city found"
        label="City"
        labelHidden
        onValueChange={setCity}
        options={[
          { label: "Đà Nẵng", value: "da-nang" },
          { label: "Hà Nội", value: "ha-noi" },
          { label: "Hội An", value: "hoi-an" },
          { label: "Huế", value: "hue" },
        ]}
        placeholder="Search for a city"
        resultsText={(count: number) => `${count} cities found`}
        value={city}
      />
    </div>
  );
}

export { ComboboxLabelHidden };
