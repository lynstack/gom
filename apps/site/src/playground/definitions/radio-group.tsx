"use client";

import type {
  RadioGroupOrientation,
  RadioGroupVariant,
} from "@lynstack/gom-react/radio-group";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a radio group that its playground sets. `value` is set by the group itself. */
type Shown = Readonly<{
  description: string;
  disabled: boolean;
  error: string;
  label: string;
  labelHidden: boolean;
  orientation: RadioGroupOrientation;
  value: string;
  variant: RadioGroupVariant;
}>;

const OPENS: Shown = {
  description: "You can change this at any time.",
  disabled: false,
  error: "",
  label: "Who can listen",
  labelHidden: false,
  orientation: "vertical",
  value: "me",
  variant: "list",
};

const OPTIONS = [
  { label: "Only me", value: "me" },
  { label: "People with the link", value: "link" },
  { label: "Everyone", value: "everyone" },
];

function preview(props: PreviewProps<Shown>): ReactNode {
  const { shown } = props;
  return (
    <RadioGroup
      description={wordsOf(shown.description)}
      disabled={shown.disabled}
      error={wordsOf(shown.error)}
      label={shown.label}
      labelHidden={shown.labelHidden}
      onValueChange={(next: string) => {
        props.change("value", next);
      }}
      options={OPTIONS}
      orientation={shown.orientation}
      value={shown.value}
      variant={shown.variant}
    />
  );
}

/** The playground of RadioGroup. */
function RadioGroupPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={["onValueChange={setValue}", "options={options}", "value={value}"]}
      opens={OPENS}
      preview={preview}
      tag="RadioGroup"
    />
  );
}

export { RadioGroupPlayground };
