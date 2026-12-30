"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import type { ReactElement, ReactNode } from "react";
import { SplitButton } from "@lynstack/gom-react/split-button";

function copyLink(): void {
  // Your app copies the link here.
}

function showCode(): void {
  // Your app shows the QR code here.
}

function email(): void {
  // Your app starts an email with the link here.
}

/** The other ways to share, in a menu that opens from the button it is given. */
function otherWays(trigger: Readonly<ReactElement>): ReactNode {
  return (
    <Menu align="end" trigger={trigger}>
      <MenuItem onSelect={showCode}>Show a QR code</MenuItem>
      <MenuItem onSelect={email}>Send by email</MenuItem>
    </Menu>
  );
}

/** One way to share that most people take, and the others behind the arrow. */
function SplitButtonShare(): ReactNode {
  return (
    <SplitButton
      more={otherWays}
      moreLabel="More ways to share"
      onClick={copyLink}
      variant="primary"
    >
      Copy link
    </SplitButton>
  );
}

export { SplitButtonShare };
