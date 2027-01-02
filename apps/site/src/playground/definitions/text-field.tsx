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
  prefix: string;
  size: TextFieldSize;
  suffix: string;
}>;

const OPENS: Shown = {
  description: "Shown in your list of voices.",
  disabled: false,
  error: "",
  label: "Voice name",
  labelHidden: false,
  prefix: "",
  size: "md",
  suffix: "",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { shown } = props;
  return (
    <TextField
      className="w-full max-w-xs"
      defaultValue="Sam’s voice"
      description={wordsOf(shown.description)}
      disabled={shown.disabled}
      error={wordsOf(shown.error)}
      label={shown.label}
      labelHidden={shown.labelHidden}
      prefix={wordsOf(shown.prefix)}
      size={shown.size}
      suffix={wordsOf(shown.suffix)}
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
