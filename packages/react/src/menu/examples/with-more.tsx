"use client";

import {
  Menu,
  MenuItem,
  MenuSeparator,
  MenuSub,
} from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

function rename(): void {
  // Your app asks for the voice's new name here.
}

function duplicate(): void {
  // Your app duplicates the voice here.
}

function moveToMine(): void {
  // Your app moves the voice to the user's own folder here.
}

function moveToShared(): void {
  // Your app moves the voice to the shared folder here.
}

function moveToArchive(): void {
  // Your app moves the voice to the archive here.
}

function remove(): void {
  // Your app deletes the voice here, after a confirmation.
}

/** An item that opens a submenu next to it: the folders a voice can be moved to. */
function MenuWithMore(): ReactNode {
  return (
    <Menu trigger={<Button variant="outline">Tâm’s voice</Button>}>
      <MenuItem onSelect={rename}>Rename</MenuItem>
      <MenuItem onSelect={duplicate}>Duplicate</MenuItem>
      <MenuSub label="Move to folder">
        <MenuItem onSelect={moveToMine}>My voices</MenuItem>
        <MenuItem onSelect={moveToShared}>Shared</MenuItem>
        <MenuItem onSelect={moveToArchive}>Archive</MenuItem>
      </MenuSub>
      <MenuSeparator />
      <MenuItem onSelect={remove} variant="destructive">
        Delete the voice
      </MenuItem>
    </Menu>
  );
}

export { MenuWithMore };
