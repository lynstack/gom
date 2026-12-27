"use client";

import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a switch that its playground sets. */
type Shown = Readonly<{
  busy: boolean;
  checked: boolean;
  description: string;
  disabled: boolean;
  label: string;
}>;

const OPENS: Shown = {
  busy: false,
  checked: true,
  description: "Plays the next passage when this one ends.",
  disabled: false,
  label: "Autoplay",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { busy, checked, description, disabled, label } = props.shown;
  return (
    <Switch
      busy={busy}
      checked={checked}
      className="w-full max-w-xs"
      description={wordsOf(description)}
      disabled={disabled}
      label={label}
      onCheckedChange={(next: boolean) => {
        props.change("checked", next);
      }}
    />
  );
}

/** The playground of Switch: the switch itself sets `checked`. */
function SwitchPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={["onCheckedChange={setChecked}"]}
      opens={OPENS}
      preview={preview}
      tag="Switch"
    />
  );
}

export { SwitchPlayground };
