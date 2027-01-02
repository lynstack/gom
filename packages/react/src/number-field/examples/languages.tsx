"use client";

import { NumberField } from "@lynstack/gom-react/number-field";
import type { ReactNode } from "react";
import { useState } from "react";

const LANGUAGES = [
  ["en-US", "In English"],
  ["vi-VN", "In Vietnamese"],
  ["fr-FR", "In French"],
] as const;

/** The weight at first. */
const WEIGHT = 1234.5;

/** One number, which each language writes, and reads, with marks of its own. */
function NumberFieldLanguages(): ReactNode {
  const [weight, setWeight] = useState<number | undefined>(WEIGHT);
  return (
    <div className="grid w-full max-w-80 gap-4">
      {LANGUAGES.map(([locale, name]) => (
        <NumberField
          invalidText={() => "Enter a number with at most 2 decimals."}
          key={locale}
          label={name}
          locale={locale}
          maxDecimals={2}
          min={0}
          onValueChange={setWeight}
          step={0.5}
          suffix="kg"
          value={weight}
        />
      ))}
    </div>
  );
}

export { NumberFieldLanguages };
