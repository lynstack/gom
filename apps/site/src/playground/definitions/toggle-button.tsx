"use client";

import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import type { ToggleButtonSize } from "@lynstack/gom-react/toggle-button";
import { boldIcon } from "@/playground/playground-icons.tsx";

/** The props of a toggle button that its playground sets. */
type Shown = Readonly<{
  busy: boolean;
  disabled: boolean;
  label: string;
  labelHidden: boolean;
  pressed: boolean;
  size: ToggleButtonSize;
}>;

const OPENS: Shown = {
  busy: false,
  disabled: false,
  label: "Bold",
  labelHidden: false,
  pressed: true,
  size: "md",
};

/** A label that is hidden needs an icon, which the types ask for: the button of the playground always has one. */
function preview(props: PreviewProps<Shown>): ReactNode {
  const { busy, disabled, label, labelHidden, pressed, size } = props.shown;
  function press(next: boolean): void {
    props.change("pressed", next);
  }
  return labelHidden ? (
    <ToggleButton
      busy={busy}
      disabled={disabled}
      icon={boldIcon()}
      label={label}
      labelHidden
      onPressedChange={press}
      pressed={pressed}
      size={size}
    />
  ) : (
    <ToggleButton
      busy={busy}
      disabled={disabled}
      icon={boldIcon()}
      label={label}
      onPressedChange={press}
      pressed={pressed}
      size={size}
    />
  );
}

/** The playground of ToggleButton: a press on the button itself sets `pressed`. */
function ToggleButtonPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={["icon={<BoldIcon />}", "onPressedChange={setPressed}"]}
      opens={OPENS}
      preview={preview}
      tag="ToggleButton"
    />
  );
}

export { ToggleButtonPlayground };
