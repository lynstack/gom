"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

function rename(): void {
  // Your app asks for the voice's new name here.
}

/** What not to do: a menu with one action. The action is two clicks away, and a button would show it. */
function MenuOneItem(): ReactNode {
  return (
    <Menu trigger={<Button variant="outline">Actions</Button>}>
      <MenuItem onSelect={rename}>Rename</MenuItem>
    </Menu>
  );
}

export { MenuOneItem };
