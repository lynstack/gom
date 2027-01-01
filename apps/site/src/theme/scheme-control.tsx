"use client";

import { choiceOf, choose, useSchemeChoice } from "@/theme/scheme-choice.ts";
import type { Choice } from "@/theme/scheme-choice.ts";
import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";

const SCHEMES: readonly { readonly label: string; readonly value: Choice }[] = [
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
  { label: "System", value: "system" },
];

/** The scheme of the site: light, dark, or what the system asks for. */
function SchemeControl(props: {
  readonly labelHidden?: boolean;
  readonly size: "compact" | "sm";
}): ReactNode {
  const choice = useSchemeChoice();
  return (
    <SegmentedControl
      label="Color scheme"
      labelHidden={props.labelHidden}
      onValueChange={(value: Choice) => {
        choose(choiceOf(value));
      }}
      options={SCHEMES}
      size={props.size}
      value={choice}
    />
  );
}

export { SchemeControl };
