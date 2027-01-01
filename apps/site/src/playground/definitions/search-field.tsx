"use client";

import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { SearchField } from "@lynstack/gom-react/search-field";
import type { SearchFieldSize } from "@lynstack/gom-react/search-field";

/** The props of a search field that its playground sets. `value` is set by the field itself. */
type Shown = Readonly<{
  busy: boolean;
  disabled: boolean;
  label: string;
  placeholder: string;
  size: SearchFieldSize;
  value: string;
}>;

const OPENS: Shown = {
  busy: false,
  disabled: false,
  label: "Search orders",
  placeholder: "Customer or item",
  size: "md",
  value: "",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { shown } = props;
  return (
    <SearchField
      busy={shown.busy}
      className="w-full max-w-xs"
      disabled={shown.disabled}
      label={shown.label}
      onValueChange={(next: string) => {
        props.change("value", next);
      }}
      placeholder={shown.placeholder}
      size={shown.size}
      value={shown.value}
    />
  );
}

/** The playground of SearchField. */
function SearchFieldPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={["onValueChange={setValue}", "value={value}"]}
      opens={OPENS}
      preview={preview}
      tag="SearchField"
    />
  );
}

export { SearchFieldPlayground };
