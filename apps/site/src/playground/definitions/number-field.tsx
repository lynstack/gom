"use client";

import { NumberField } from "@lynstack/gom-react/number-field";
import type { NumberFieldSize } from "@lynstack/gom-react/number-field";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a number field that its playground sets. */
type Shown = Readonly<{
  description: string;
  disabled: boolean;
  error: string;
  label: string;
  labelHidden: boolean;
  max: number;
  min: number;
  prefix: string;
  size: NumberFieldSize;
  step: number;
  suffix: string;
  value: number;
}>;

const OPENS: Shown = {
  description: "Before tax.",
  disabled: false,
  error: "",
  label: "Price",
  labelHidden: false,
  max: 10_000,
  min: 0,
  prefix: "$",
  size: "md",
  step: 1,
  suffix: "",
  value: 1250,
};

/** The one message of the playground, whatever is wrong with what is typed. */
function invalidText(): string {
  return "Enter a number in the range.";
}

function preview(props: PreviewProps<Shown>): ReactNode {
  const { shown } = props;
  return (
    <NumberField
      className="w-full max-w-xs"
      decrementLabel="Less"
      description={wordsOf(shown.description)}
      disabled={shown.disabled}
      error={wordsOf(shown.error)}
      incrementLabel="More"
      invalidText={invalidText}
      label={shown.label}
      labelHidden={shown.labelHidden}
      locale="en-US"
      max={shown.max}
      min={shown.min}
      onValueChange={(next: number | undefined) => {
        props.change("value", next ?? shown.value);
      }}
      prefix={wordsOf(shown.prefix)}
      size={shown.size}
      step={shown.step}
      suffix={wordsOf(shown.suffix)}
      value={shown.value}
    />
  );
}

/** The playground of NumberField. */
function NumberFieldPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[
        'decrementLabel="Less"',
        'incrementLabel="More"',
        "invalidText={messageFor}",
        'locale="en-US"',
        "onValueChange={setValue}",
      ]}
      opens={OPENS}
      preview={preview}
      tag="NumberField"
    />
  );
}

export { NumberFieldPlayground };
