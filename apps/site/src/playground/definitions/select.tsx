"use client";

import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import type { SelectSize } from "@lynstack/gom-react/select";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a select that its playground sets. `value` is set by the select itself. */
type Shown = Readonly<{
  busy: boolean;
  description: string;
  disabled: boolean;
  error: string;
  label: string;
  labelHidden: boolean;
  placeholder: string;
  size: SelectSize;
  value: string;
}>;

const OPENS: Shown = {
  busy: false,
  description: "The voice reads in this language.",
  disabled: false,
  error: "",
  label: "Language",
  labelHidden: false,
  placeholder: "Choose a language",
  size: "md",
  value: "",
};

const OPTIONS = [
  { label: "English", value: "en" },
  { label: "Español", value: "es" },
  { label: "Français", value: "fr" },
  { label: "Tiếng Việt", value: "vi" },
  { label: "日本語", value: "ja" },
];

function preview(props: PreviewProps<Shown>): ReactNode {
  const { shown } = props;
  return (
    <Select
      busy={shown.busy}
      className="w-full max-w-xs"
      description={wordsOf(shown.description)}
      disabled={shown.disabled}
      error={wordsOf(shown.error)}
      label={shown.label}
      labelHidden={shown.labelHidden}
      onValueChange={(next: string) => {
        props.change("value", next);
      }}
      options={OPTIONS}
      placeholder={shown.placeholder}
      size={shown.size}
      value={shown.value === "" ? undefined : shown.value}
    />
  );
}

/** The playground of Select. */
function SelectPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={["onValueChange={setValue}", "options={options}", "value={value}"]}
      opens={OPENS}
      preview={preview}
      tag="Select"
    />
  );
}

export { SelectPlayground };
