"use client";

import { Menu, MenuCheckboxItem } from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** Items that are checked or not, each on its own: the menu stays open, so the user can toggle several. */
function MenuToggles(): ReactNode {
  const [grid, setGrid] = useState(true);
  const [rulers, setRulers] = useState(false);
  const [notes, setNotes] = useState(true);
  return (
    <Menu trigger={<Button variant="outline">View</Button>}>
      <MenuCheckboxItem
        checked={grid}
        onCheckedChange={setGrid}
        shortcut={["⌘", "G"]}
      >
        Grid
      </MenuCheckboxItem>
      <MenuCheckboxItem
        checked={rulers}
        onCheckedChange={setRulers}
        shortcut={["⌘", "R"]}
      >
        Rulers
      </MenuCheckboxItem>
      <MenuCheckboxItem checked={notes} onCheckedChange={setNotes}>
        Notes
      </MenuCheckboxItem>
    </Menu>
  );
}

export { MenuToggles };
