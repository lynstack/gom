"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import type { ReactElement, ReactNode } from "react";
import type {
  SplitButtonSize,
  SplitButtonVariant,
} from "@lynstack/gom-react/split-button";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import { SplitButton } from "@lynstack/gom-react/split-button";

/** The props of a split button that its playground sets. */
type Shown = Readonly<{
  busy: boolean;
  children: string;
  disabled: boolean;
  moreLabel: string;
  size: SplitButtonSize;
  variant: SplitButtonVariant;
}>;

const OPENS: Shown = {
  busy: false,
  children: "Copy link",
  disabled: false,
  moreLabel: "More ways to share",
  size: "md",
  variant: "primary",
};

function share(): void {
  // An app shares here.
}

/** The other ways to share, in a menu that the button it is given opens. */
function otherWays(trigger: Readonly<ReactElement>): ReactNode {
  return (
    <Menu align="end" trigger={trigger}>
      <MenuItem onSelect={share}>Show a QR code</MenuItem>
      <MenuItem onSelect={share}>Send by email</MenuItem>
    </Menu>
  );
}

function preview(props: PreviewProps<Shown>): ReactNode {
  const { busy, children, disabled, moreLabel, size, variant } = props.shown;
  return (
    <SplitButton
      busy={busy}
      disabled={disabled}
      more={otherWays}
      moreLabel={moreLabel}
      size={size}
      variant={variant}
    >
      {children}
    </SplitButton>
  );
}

/** The playground of SplitButton. */
function SplitButtonPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={["more={otherWays}", "onClick={copyLink}"]}
      opens={OPENS}
      preview={preview}
      tag="SplitButton"
    />
  );
}

export { SplitButtonPlayground };
