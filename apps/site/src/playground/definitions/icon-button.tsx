"use client";

import type {
  IconButtonSize,
  IconButtonVariant,
} from "@lynstack/gom-react/icon-button";
import { IconButton } from "@lynstack/gom-react/icon-button";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { plusIcon } from "@/playground/playground-icons.tsx";

/** The props of an icon button that its playground sets. */
type Shown = Readonly<{
  busy: boolean;
  disabled: boolean;
  label: string;
  size: IconButtonSize;
  variant: IconButtonVariant;
}>;

const OPENS: Shown = {
  busy: false,
  disabled: false,
  label: "Add a voice",
  size: "md",
  variant: "primary",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { busy, disabled, label, size, variant } = props.shown;
  return (
    <IconButton
      busy={busy}
      disabled={disabled}
      label={label}
      size={size}
      variant={variant}
    >
      {plusIcon()}
    </IconButton>
  );
}

/** The playground of IconButton. Its icon is the app's own, so the code names one. */
function IconButtonPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[]}
      inside="<PlusIcon />"
      opens={OPENS}
      preview={preview}
      tag="IconButton"
    />
  );
}

export { IconButtonPlayground };
