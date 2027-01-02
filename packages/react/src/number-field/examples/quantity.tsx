"use client";

import { NumberField } from "@lynstack/gom-react/number-field";
import type { ReactNode } from "react";
import { useState } from "react";

/** How many are left. */
const LEFT = 12;

/** A small count, with a button to make it smaller and one to make it larger, which stop at the ends. */
function NumberFieldQuantity(): ReactNode {
  const [quantity, setQuantity] = useState<number | undefined>(1);
  return (
    <NumberField
      className="w-40"
      decrementLabel="One less"
      description={`${LEFT} left`}
      incrementLabel="One more"
      invalidText={() => `Enter 1 to ${LEFT}.`}
      label="Quantity"
      locale="en-US"
      max={LEFT}
      min={1}
      onValueChange={setQuantity}
      value={quantity}
    />
  );
}

export { NumberFieldQuantity };
