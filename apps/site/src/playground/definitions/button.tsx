"use client";

import type { ButtonSize, ButtonVariant } from "@lynstack/gom-react/button";
import { Button } from "@lynstack/gom-react/button";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

/** The props of a button that its playground sets. */
type Shown = Readonly<{
  busy: boolean;
  children: string;
  disabled: boolean;
  size: ButtonSize;
  variant: ButtonVariant;
}>;

const OPENS: Shown = {
  busy: false,
  children: "Save changes",
  disabled: false,
  size: "md",
  variant: "primary",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { busy, children, disabled, size, variant } = props.shown;
  return (
    <Button busy={busy} disabled={disabled} size={size} variant={variant}>
      {children}
    </Button>
  );
}

/** The playground of Button. */
function ButtonPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[]}
      opens={OPENS}
      preview={preview}
      tag="Button"
    />
  );
}

export { ButtonPlayground };
