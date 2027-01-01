"use client";

import { Checkbox } from "@lynstack/gom-react/checkbox";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a checkbox that its playground sets. `checked` is set by the checkbox itself. */
type Shown = Readonly<{
  busy: boolean;
  checked: boolean;
  description: string;
  disabled: boolean;
  error: string;
  label: string;
  labelHidden: boolean;
  required: boolean;
}>;

const OPENS: Shown = {
  busy: false,
  checked: true,
  description: "",
  disabled: false,
  error: "",
  label: "Email me when a reading is done",
  labelHidden: false,
  required: false,
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { shown } = props;
  return (
    <Checkbox
      busy={shown.busy}
      checked={shown.checked}
      description={wordsOf(shown.description)}
      disabled={shown.disabled}
      error={wordsOf(shown.error)}
      label={shown.label}
      labelHidden={shown.labelHidden}
      onCheckedChange={(next: boolean) => {
        props.change("checked", next);
      }}
      required={shown.required}
    />
  );
}

/** The playground of Checkbox. */
function CheckboxPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={["checked={checked}", "onCheckedChange={setChecked}"]}
      opens={OPENS}
      preview={preview}
      tag="Checkbox"
    />
  );
}

export { CheckboxPlayground };
