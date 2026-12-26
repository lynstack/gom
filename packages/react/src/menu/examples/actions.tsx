"use client";

import { Menu, MenuItem, MenuSeparator } from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

function rename(): void {
  // Your app asks for the voice's new name here.
}

function duplicate(): void {
  // Your app duplicates the voice here.
}

function download(): void {
  // Your app downloads the voice's recording here, once there is one.
}

function remove(): void {
  // Your app deletes the voice here, after a confirmation.
}

/** The actions on a voice: one that is disabled, and one that deletes. */
function MenuActions(): ReactNode {
  return (
    <Menu trigger={<Button variant="outline">Options</Button>}>
      <MenuItem onSelect={rename}>Rename</MenuItem>
      <MenuItem onSelect={duplicate}>Duplicate</MenuItem>
      <MenuItem disabled onSelect={download}>
        Download
      </MenuItem>
      <MenuSeparator />
      <MenuItem onSelect={remove} variant="destructive">
        Delete the voice
      </MenuItem>
    </Menu>
  );
}

export { MenuActions };
