"use client";

import { Menu, MenuItem, MenuSeparator } from "@lynstack/gom-react/menu";
import { IconButton } from "@lynstack/gom-react/icon-button";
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

/** Three dots: your own icon for more options. */
function moreIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <circle cx="4.5" cy="10" r="1.5" />
      <circle cx="10" cy="10" r="1.5" />
      <circle cx="15.5" cy="10" r="1.5" />
    </svg>
  );
}

/** A menu at the end of a row. Its trigger shows only an icon, so it is an IconButton, whose label is the menu's accessible name, and the list aligns with the end edge of the trigger. */
function MenuAtTheEnd(): ReactNode {
  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-3 rounded-2xl border border-border bg-card py-2 ps-4 pe-2 text-sm font-medium text-card-foreground">
      Lan’s voice
      <Menu
        align="end"
        trigger={<IconButton label="More options">{moreIcon()}</IconButton>}
      >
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
    </div>
  );
}

export { MenuAtTheEnd };
