"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import type { ReactElement, ReactNode } from "react";
import { SplitButton } from "@lynstack/gom-react/split-button";

function save(): void {
  // Your app saves the page here.
}

/** The other ways to save, in a menu. */
function otherWays(trigger: Readonly<ReactElement>): ReactNode {
  return (
    <Menu align="end" trigger={trigger}>
      <MenuItem onSelect={save}>Save as a copy</MenuItem>
      <MenuItem onSelect={save}>Save as a template</MenuItem>
    </Menu>
  );
}

/** The three sizes: 32, 36 and 40 px tall. On touch screens each is at least 44 px. */
function SplitButtonSizes(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SplitButton
        more={otherWays}
        moreLabel="More ways to save"
        onClick={save}
        size="sm"
      >
        Small
      </SplitButton>
      <SplitButton
        more={otherWays}
        moreLabel="More ways to save"
        onClick={save}
        size="compact"
      >
        Compact
      </SplitButton>
      <SplitButton
        more={otherWays}
        moreLabel="More ways to save"
        onClick={save}
      >
        Medium
      </SplitButton>
    </div>
  );
}

export { SplitButtonSizes };
