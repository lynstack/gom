"use client";

import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import { ProgressBar } from "@lynstack/gom-react/progress-bar";
import type { ProgressBarVariant } from "@lynstack/gom-react/progress-bar";
import type { ReactNode } from "react";

/** The props of a progress bar that its playground sets. */
type Shown = Readonly<{
  label: string;
  value: number;
  variant: ProgressBarVariant;
}>;

const OPENS: Shown = {
  label: "Uploading report.pdf",
  value: 62,
  variant: "primary",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { label, value, variant } = props.shown;
  return (
    <ProgressBar
      className="w-full max-w-xs"
      label={label}
      value={value}
      variant={variant}
    />
  );
}

/** The playground of ProgressBar. */
function ProgressBarPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[]}
      opens={OPENS}
      preview={preview}
      tag="ProgressBar"
    />
  );
}

export { ProgressBarPlayground };
