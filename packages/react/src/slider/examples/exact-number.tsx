"use client";

import type { ReactNode } from "react";
import { Slider } from "@lynstack/gom-react/slider";
import { useState } from "react";

/** The year at first. */
const OPENS_AT = 1990;

/** A year of birth on a slider, which a form should avoid: each pixel is a year or less, and the user knows the number already. */
function SliderExactNumber(): ReactNode {
  const [year, setYear] = useState(OPENS_AT);
  return (
    <Slider
      className="w-full max-w-80"
      label="Year of birth"
      max={2026}
      min={1900}
      onValueChange={setYear}
      value={year}
      valueText={`${year}`}
    />
  );
}

export { SliderExactNumber };
