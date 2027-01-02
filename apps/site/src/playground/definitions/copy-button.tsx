"use client";

import type { Control, PlaygroundProps } from "@/playground/control.ts";
import { CopyButton } from "@lynstack/gom-react/copy-button";
import type { CopyButtonSize } from "@lynstack/gom-react/copy-button";
import type { IconButtonVariant } from "@lynstack/gom-react/icon-button";
import { Playground } from "@/playground/playground.tsx";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

/** The props of a copy button that its playground sets. */
type Shown = Readonly<{
  copiedLabel: string;
  disabled: boolean;
  failedLabel: string;
  label: string;
  labelHidden: boolean;
  size: CopyButtonSize;
  variant: IconButtonVariant;
}>;

const OPENS: Shown = {
  copiedLabel: "Copied",
  disabled: false,
  failedLabel: "Could not copy",
  label: "Copy link",
  labelHidden: false,
  size: "md",
  variant: "secondary",
};

/** The variants that only a button with a visible label has, which the playground leaves out: it can hide the label. */
const WITH_LABEL_ONLY: ReadonlySet<string> = new Set([
  "destructive-ghost",
  "destructive-outline",
  "link",
]);

/** `control` with the options that the button has in both its forms. */
function inBothForms(control: Control): Control {
  return {
    ...control,
    options: control.options.filter(
      (option: string) => !WITH_LABEL_ONLY.has(option),
    ),
  };
}

function preview(props: PreviewProps<Shown>): ReactNode {
  const { shown } = props;
  return (
    <CopyButton
      copiedLabel={shown.copiedLabel}
      disabled={shown.disabled}
      failedLabel={shown.failedLabel}
      label={shown.label}
      labelHidden={shown.labelHidden}
      size={shown.size}
      value="https://notes.example/n/quiet-river-42"
      variant={shown.variant}
    />
  );
}

/** The playground of CopyButton. */
function CopyButtonPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls.map((control) => inBothForms(control))}
      fixed={["value={link}"]}
      opens={OPENS}
      preview={preview}
      tag="CopyButton"
    />
  );
}

export { CopyButtonPlayground };
