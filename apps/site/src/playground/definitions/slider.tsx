"use client";

import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { Slider } from "@lynstack/gom-react/slider";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a slider that its playground sets. */
type Shown = Readonly<{
  description: string;
  disabled: boolean;
  label: string;
  labelHidden: boolean;
  max: number;
  min: number;
  step: number;
  value: number;
}>;

const OPENS: Shown = {
  description: "",
  disabled: false,
  label: "Reading speed",
  labelHidden: false,
  max: 2,
  min: 0.5,
  step: 0.05,
  value: 1.15,
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { shown } = props;
  return (
    <Slider
      className="w-full max-w-xs"
      description={wordsOf(shown.description)}
      disabled={shown.disabled}
      label={shown.label}
      labelHidden={shown.labelHidden}
      max={shown.max}
      min={shown.min}
      onValueChange={(next: number) => {
        props.change("value", next);
      }}
      step={shown.step}
      value={shown.value}
      valueText={`${shown.value}×`}
    />
  );
}

/** The playground of Slider. */
function SliderPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={["onValueChange={setValue}", "valueText={valueText}"]}
      opens={OPENS}
      preview={preview}
      tag="Slider"
    />
  );
}

export { SliderPlayground };
