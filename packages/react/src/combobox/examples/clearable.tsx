"use client";

import { Combobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** A combobox that can go back to nothing selected, by the button that `clearLabel` names. `setCity` then receives `undefined`. */
function ComboboxClearable(): ReactNode {
  const [city, setCity] = useState<string | undefined>("hue");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Combobox
        clearLabel="Clear the city"
        description="Leave it empty to see every trip."
        emptyText="No city found"
        label="City"
        onValueChange={setCity}
        options={[
          { label: "Đà Nẵng", value: "da-nang" },
          { label: "Hà Nội", value: "ha-noi" },
          { label: "Hội An", value: "hoi-an" },
          { label: "Huế", value: "hue" },
        ]}
        placeholder="Every city"
        resultsText={(count: number) => `${count} cities found`}
        value={city}
      />
    </div>
  );
}

export { ComboboxClearable };
