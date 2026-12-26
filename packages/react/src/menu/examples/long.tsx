"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** Enough voices for a list taller than any viewport. */
const VOICES = 30;

function read(): void {
  // Your app reads with the selected voice here.
}

/** The item of each voice, by its number. */
function voices(): ReactNode {
  return Array.from({ length: VOICES }, (_voice: unknown, at: number) => (
    <MenuItem key={at} onSelect={read}>
      Voice {at + 1}
    </MenuItem>
  ));
}

/** A menu taller than the space available: it ends inside the viewport, and scrolls. */
function MenuLong(): ReactNode {
  return (
    <Menu trigger={<Button variant="outline">Choose a voice</Button>}>
      {voices()}
    </Menu>
  );
}

export { MenuLong };
