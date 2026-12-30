"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import type { ReactElement, ReactNode } from "react";
import { Spinner } from "@lynstack/gom-react/spinner";
import { SplitButton } from "@lynstack/gom-react/split-button";
import { useState } from "react";

/** The main action in the loading state (`busy`): it keeps focus and ignores a second click, and the menu still opens, here to stop it. */
function SplitButtonPublishing(): ReactNode {
  const [publishing, setPublishing] = useState(true);

  function menu(trigger: Readonly<ReactElement>): ReactNode {
    return (
      <Menu align="end" trigger={trigger}>
        <MenuItem
          disabled={!publishing}
          onSelect={() => {
            setPublishing(false);
          }}
        >
          Stop publishing
        </MenuItem>
      </Menu>
    );
  }

  return (
    <SplitButton
      busy={publishing}
      more={menu}
      moreLabel="More about publishing"
      onClick={() => {
        setPublishing(true);
      }}
      variant="primary"
    >
      {publishing && <Spinner />}
      {publishing ? "Publishing…" : "Publish"}
    </SplitButton>
  );
}

export { SplitButtonPublishing };
