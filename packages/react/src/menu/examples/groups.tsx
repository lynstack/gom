"use client";

import {
  Menu,
  MenuGroup,
  MenuItem,
  MenuSeparator,
} from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

function rename(): void {
  // Your app asks for the voice's new name here.
}

function duplicate(): void {
  // Your app duplicates the voice here.
}

function download(): void {
  // Your app downloads the voice's recording here.
}

function share(): void {
  // Your app creates a link to the voice's recording here.
}

/** Items in two groups, each under its label, with a separator between them. */
function MenuGroups(): ReactNode {
  return (
    <Menu trigger={<Button variant="outline">Options</Button>}>
      <MenuGroup label="Voice">
        <MenuItem onSelect={rename}>Rename</MenuItem>
        <MenuItem onSelect={duplicate}>Duplicate</MenuItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuGroup label="File">
        <MenuItem onSelect={download}>Download</MenuItem>
        <MenuItem onSelect={share}>Share</MenuItem>
      </MenuGroup>
    </Menu>
  );
}

export { MenuGroups };
