"use client";

import { Combobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** An airport that a plane leaves from. */
type Airport = "dad" | "han" | "sgn";

/** A combobox with nothing selected yet, which is invalid while your app passes it an error: here, until the user selects an option. */
function ComboboxInvalid(): ReactNode {
  const [airport, setAirport] = useState<Airport>();
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Combobox
        emptyText="No airport found"
        error={airport === undefined ? "Choose an airport." : undefined}
        label="From"
        onValueChange={setAirport}
        options={[
          { keywords: ["Đà Nẵng"], label: "Da Nang (DAD)", value: "dad" },
          { keywords: ["Hà Nội"], label: "Hanoi (HAN)", value: "han" },
          {
            keywords: ["Saigon"],
            label: "Ho Chi Minh City (SGN)",
            value: "sgn",
          },
        ]}
        placeholder="City or airport"
        resultsText={(count: number) => `${count} airports found`}
        value={airport}
      />
    </div>
  );
}

export { ComboboxInvalid };
