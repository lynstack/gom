"use client";

import { PasswordField } from "@lynstack/gom-react/password-field";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a password field that its playground sets. */
type Shown = Readonly<{
  description: string;
  disabled: boolean;
  error: string;
  hideLabel: string;
  label: string;
  labelHidden: boolean;
  showLabel: string;
  visible: boolean;
}>;

const OPENS: Shown = {
  description: "",
  disabled: false,
  error: "",
  hideLabel: "Hide password",
  label: "Password",
  labelHidden: false,
  showLabel: "Show password",
  visible: false,
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { shown } = props;
  return (
    <PasswordField
      autoComplete="off"
      className="w-full max-w-xs"
      defaultValue="a-secret-password"
      description={wordsOf(shown.description)}
      disabled={shown.disabled}
      error={wordsOf(shown.error)}
      hideLabel={shown.hideLabel}
      label={shown.label}
      labelHidden={shown.labelHidden}
      onVisibleChange={(next: boolean) => {
        props.change("visible", next);
      }}
      showLabel={shown.showLabel}
      visible={shown.visible}
    />
  );
}

/** The playground of PasswordField: uncontrolled, so that it can be typed in. */
function PasswordFieldPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[
        'autoComplete="current-password"',
        "onVisibleChange={setVisible}",
      ]}
      opens={OPENS}
      preview={preview}
      tag="PasswordField"
    />
  );
}

export { PasswordFieldPlayground };
