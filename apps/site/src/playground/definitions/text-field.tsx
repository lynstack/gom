"use client";

import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import type { TextFieldSize } from "@lynstack/gom-react/text-field";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a text field that its playground sets. */
type Shown = Readonly<{
  description: string;
  disabled: boolean;
  error: string;
  label: string;
  labelHidden: boolean;
  size: TextFieldSize;
}>;

const OPENS: Shown = {
  description: "Shown in your list of voices.",
  disabled: false,
  error: "",
  label: "Voice name",
  labelHidden: false,
  size: "md",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { description, disabled, error, label, labelHidden, size } =
    props.shown;
  return (
    <TextField
      className="w-full max-w-xs"
      defaultValue="Sam’s voice"
      description={wordsOf(description)}
      disabled={disabled}
      error={wordsOf(error)}
      label={label}
      labelHidden={labelHidden}
      size={size}
    />
  );
}

/** The playground of TextField: uncontrolled, so that it can be typed in. */
function TextFieldPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={['defaultValue="Sam’s voice"']}
      opens={OPENS}
      preview={preview}
      tag="TextField"
    />
  );
}

export { TextFieldPlayground };
