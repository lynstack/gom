"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import type { ReactElement, ReactNode } from "react";
import { SplitButton } from "@lynstack/gom-react/split-button";

function act(): void {
  // Your app does what the item says here.
}

/** Actions that have nothing to do with the main one. */
function others(trigger: Readonly<ReactElement>): ReactNode {
  return (
    <Menu align="end" trigger={trigger}>
      <MenuItem onSelect={act}>Rename the page</MenuItem>
      <MenuItem onSelect={act}>Sign out</MenuItem>
    </Menu>
  );
}

/** What not to do: actions that have nothing to do with the main one behind its arrow, where nobody looks for them. */
function SplitButtonUnrelated(): ReactNode {
  return (
    <SplitButton more={others} moreLabel="More" onClick={act} variant="primary">
      Copy link
    </SplitButton>
  );
}

export { SplitButtonUnrelated };
