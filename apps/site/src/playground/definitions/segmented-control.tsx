"use client";

import type {
  SegmentedControlSize,
  SegmentedControlVariant,
} from "@lynstack/gom-react/segmented-control";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";

/** The props of a segmented control that its playground sets. `value` is set by the control itself. */
type Shown = Readonly<{
  disabled: boolean;
  label: string;
  labelHidden: boolean;
  size: SegmentedControlSize;
  value: string;
  variant: SegmentedControlVariant;
}>;

const OPENS: Shown = {
  disabled: false,
  label: "Reading speed",
  labelHidden: false,
  size: "md",
  value: "normal",
  variant: "outline",
};

const OPTIONS = [
  { label: "Slow", value: "slow" },
  { label: "Normal", value: "normal" },
  { label: "Fast", value: "fast" },
];

function preview(props: PreviewProps<Shown>): ReactNode {
  const { disabled, label, labelHidden, size, value, variant } = props.shown;
  return (
    <SegmentedControl
      disabled={disabled}
      label={label}
      labelHidden={labelHidden}
      onValueChange={(next: string) => {
        props.change("value", next);
      }}
      options={OPTIONS}
      size={size}
      value={value}
      variant={variant}
    />
  );
}

/** The playground of SegmentedControl. */
function SegmentedControlPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={["onValueChange={setValue}", "options={options}", "value={value}"]}
      opens={OPENS}
      preview={preview}
      tag="SegmentedControl"
    />
  );
}

export { SegmentedControlPlayground };
