"use client";

import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { Textarea } from "@lynstack/gom-react/textarea";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a text area that its playground sets. */
type Shown = Readonly<{
  description: string;
  disabled: boolean;
  error: string;
  label: string;
  labelHidden: boolean;
}>;

const OPENS: Shown = {
  description: "The listener reads this first.",
  disabled: false,
  error: "",
  label: "Message",
  labelHidden: false,
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { description, disabled, error, label, labelHidden } = props.shown;
  return (
    <Textarea
      className="w-full max-w-xs"
      defaultValue="Hi Lan, here is the recording."
      description={wordsOf(description)}
      disabled={disabled}
      error={wordsOf(error)}
      label={label}
      labelHidden={labelHidden}
    />
  );
}

/** The playground of Textarea: uncontrolled, so that it can be typed in. */
function TextareaPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={['defaultValue="Hi Lan, here is the recording."']}
      opens={OPENS}
      preview={preview}
      tag="Textarea"
    />
  );
}

export { TextareaPlayground };
