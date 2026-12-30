"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import type { ReactElement, ReactNode } from "react";
import type {
  SplitButtonSize,
  SplitButtonVariant,
} from "@lynstack/gom-react/split-button";
import { SplitButton } from "@lynstack/gom-react/split-button";

/** What a case sets of a split button. */
interface SplitButtonTestedProps {
  readonly busy?: boolean | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly disabled?: boolean | undefined;
  readonly size?: SplitButtonSize | undefined;
  readonly variant?: SplitButtonVariant | undefined;
}

function share(): void {
  // Nothing is shared: the tests read what the button and its menu look like.
}

/** The other ways to share, in a menu. */
function otherWays(trigger: Readonly<ReactElement>): ReactNode {
  return (
    <Menu align="end" trigger={trigger}>
      <MenuItem onSelect={share}>Mã QR</MenuItem>
      <MenuItem onSelect={share}>Gửi qua thư điện tử</MenuItem>
      <MenuItem onSelect={share}>Liên kết chỉ xem</MenuItem>
    </Menu>
  );
}

/** A split button that shares a page, which each case that the tests drive sets in its own way. */
function SplitButtonTested(props: SplitButtonTestedProps): ReactNode {
  return (
    <SplitButton
      busy={props.busy}
      className={props.className}
      disabled={props.disabled}
      more={otherWays}
      moreLabel="Cách chia sẻ khác"
      size={props.size}
      variant={props.variant}
    >
      {props.children}
    </SplitButton>
  );
}

export { SplitButtonTested };
