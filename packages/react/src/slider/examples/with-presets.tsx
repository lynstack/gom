"use client";

import { Button } from "@lynstack/gom-react/button";
import { Card } from "@lynstack/gom-react/card";
import type { ReactNode } from "react";
import { Slider } from "@lynstack/gom-react/slider";
import { useState } from "react";

/** The speeds that a listener picks most. */
const PRESETS = [
  { text: "0.75×", value: 0.75 },
  { text: "1×", value: 1 },
  { text: "1.25×", value: 1.25 },
  { text: "1.5×", value: 1.5 },
];

/** The speed at first. */
const OPENS_AT = 1.25;

/** A slider under a heading that names it already, so its label is hidden, over buttons for the usual values. */
function SliderWithPresets(): ReactNode {
  const [speed, setSpeed] = useState(OPENS_AT);
  return (
    <Card className="grid w-full max-w-80 gap-3">
      <h3 className="font-semibold">Reading speed</h3>
      <Slider
        label="Reading speed"
        labelHidden
        max={2}
        min={0.5}
        onValueChange={setSpeed}
        step={0.05}
        value={speed}
        valueText={`${speed}×`}
      />
      <div className="grid grid-cols-4 gap-1.5">
        {PRESETS.map((preset: Readonly<{ text: string; value: number }>) => (
          <Button
            key={preset.text}
            onClick={() => {
              setSpeed(preset.value);
            }}
            size="sm"
          >
            {preset.text}
          </Button>
        ))}
      </div>
    </Card>
  );
}

export { SliderWithPresets };
