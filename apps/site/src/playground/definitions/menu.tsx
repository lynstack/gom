"use client";

import { Menu, MenuItem, MenuSeparator } from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

/** The props of a menu that its playground sets. */
type Shown = Readonly<{
  align: "end" | "start";
}>;

const OPENS: Shown = {
  align: "start",
};

function act(): void {
  // An app does here what the item says.
}

function preview(props: PreviewProps<Shown>): ReactNode {
  return (
    <Menu
      align={props.shown.align}
      trigger={
        <Button className="w-64" variant="outline">
          Options
        </Button>
      }
    >
      <MenuItem onSelect={act}>Rename</MenuItem>
      <MenuItem onSelect={act}>Duplicate</MenuItem>
      <MenuSeparator />
      <MenuItem onSelect={act} variant="destructive">
        Delete
      </MenuItem>
    </Menu>
  );
}

/** The playground of Menu: its button is wide, so that the two ends are seen apart. */
function MenuPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={['trigger={<Button variant="outline">Options</Button>}']}
      inside="…"
      opens={OPENS}
      preview={preview}
      tag="Menu"
    />
  );
}

export { MenuPlayground };
