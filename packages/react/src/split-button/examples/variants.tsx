"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import type { ReactElement, ReactNode } from "react";
import { SplitButton } from "@lynstack/gom-react/split-button";

function exportAs(): void {
  // Your app exports the recording here.
}

/** The other formats, in a menu. */
function formats(trigger: Readonly<ReactElement>): ReactNode {
  return (
    <Menu align="end" trigger={trigger}>
      <MenuItem onSelect={exportAs}>Export as WAV</MenuItem>
      <MenuItem onSelect={exportAs}>Export as FLAC</MenuItem>
    </Menu>
  );
}

/** The three variants: the main action of the page, an ordinary one, and one on a busy background. */
function SplitButtonVariants(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SplitButton
        more={formats}
        moreLabel="Other formats"
        onClick={exportAs}
        variant="primary"
      >
        Primary
      </SplitButton>
      <SplitButton more={formats} moreLabel="Other formats" onClick={exportAs}>
        Secondary
      </SplitButton>
      <SplitButton
        more={formats}
        moreLabel="Other formats"
        onClick={exportAs}
        variant="outline"
      >
        Outline
      </SplitButton>
    </div>
  );
}

export { SplitButtonVariants };
