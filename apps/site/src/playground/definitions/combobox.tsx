"use client";

import { Combobox } from "@lynstack/gom-react/combobox";
import type { ComboboxSize } from "@lynstack/gom-react/combobox";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a combobox that its playground sets. `value` is set by the combobox itself. */
type Shown = Readonly<{
  busy: boolean;
  clearLabel: string;
  description: string;
  disabled: boolean;
  emptyText: string;
  error: string;
  label: string;
  labelHidden: boolean;
  loadingText: string;
  placeholder: string;
  size: ComboboxSize;
  value: string;
}>;

const OPENS: Shown = {
  busy: false,
  clearLabel: "Clear the city",
  description: "Where you travel from.",
  disabled: false,
  emptyText: "No city found",
  error: "",
  label: "City",
  labelHidden: false,
  loadingText: "",
  placeholder: "Search for a city",
  size: "md",
  value: "",
};

const OPTIONS = [
  { label: "Đà Lạt", value: "da-lat" },
  { label: "Đà Nẵng", value: "da-nang" },
  { label: "Hà Nội", value: "ha-noi" },
  { label: "Hội An", value: "hoi-an" },
  { label: "Huế", value: "hue" },
  { label: "Nha Trang", value: "nha-trang" },
];

/** What a screen reader says after a search. */
function found(count: number): string {
  return `${count} cities found`;
}

function preview(props: PreviewProps<Shown>): ReactNode {
  const { shown } = props;
  return (
    <Combobox
      busy={shown.busy}
      className="w-full max-w-xs"
      clearLabel={shown.clearLabel}
      description={wordsOf(shown.description)}
      disabled={shown.disabled}
      emptyText={shown.emptyText}
      error={wordsOf(shown.error)}
      label={shown.label}
      labelHidden={shown.labelHidden}
      loadingText={shown.loadingText}
      onValueChange={(next: string | undefined) => {
        props.change("value", next ?? "");
      }}
      options={OPTIONS}
      placeholder={shown.placeholder}
      resultsText={found}
      size={shown.size}
      value={shown.value === "" ? undefined : shown.value}
    />
  );
}

/** The playground of Combobox. */
function ComboboxPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[
        "onValueChange={setValue}",
        "options={options}",
        "resultsText={found}",
        "value={value}",
      ]}
      opens={OPENS}
      preview={preview}
      tag="Combobox"
    />
  );
}

export { ComboboxPlayground };
