"use client";

import {
  Menu,
  MenuItem,
  MenuLinkItem,
  MenuSeparator,
} from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

function duplicate(): void {
  // Your app duplicates the drawing here.
}

/** Items that lead to a page, beside one that does something: a link opens in a new tab as any other. */
function MenuLinks(): ReactNode {
  return (
    <Menu trigger={<Button variant="outline">Drawing</Button>}>
      <MenuItem onSelect={duplicate} shortcut={["⌘", "D"]}>
        Duplicate
      </MenuItem>
      <MenuSeparator />
      <MenuLinkItem href="#history">Version history</MenuLinkItem>
      <MenuLinkItem href="#help">Help</MenuLinkItem>
    </Menu>
  );
}

export { MenuLinks };
