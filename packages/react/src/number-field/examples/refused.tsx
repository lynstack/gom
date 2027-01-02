"use client";

import { NumberField } from "@lynstack/gom-react/number-field";
import type { ReactNode } from "react";
import { useState } from "react";

/** The lowest offer that the shop accepts, and the offer at first. */
const LOWEST = 40;
const OFFER = 25;

/** An offer that the shop refuses: a valid number, which only the app knows to be too low. */
function NumberFieldRefused(): ReactNode {
  const [offer, setOffer] = useState<number | undefined>(OFFER);
  const isLow = offer !== undefined && offer < LOWEST;
  return (
    <div className="grid w-full max-w-80 gap-4">
      <NumberField
        error={isLow ? "The shop accepts offers from $40." : undefined}
        invalidText={() => "Enter a price, such as 45."}
        label="Your offer"
        locale="en-US"
        min={0}
        onValueChange={setOffer}
        prefix="$"
        value={offer}
      />
    </div>
  );
}

export { NumberFieldRefused };
