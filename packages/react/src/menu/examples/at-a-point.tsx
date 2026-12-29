"use client";

import {
  ContextMenu,
  Menu,
  MenuItem,
  MenuSeparator,
} from "@lynstack/gom-react/menu";
import type { MouseEvent, ReactNode } from "react";
import { IconButton } from "@lynstack/gom-react/icon-button";
import { useState } from "react";

function rename(): void {
  // Your app asks for the voice's new name here.
}

function duplicate(): void {
  // Your app duplicates the voice here.
}

function remove(): void {
  // Your app deletes the voice here, after a confirmation.
}

/** The items of the voice, the same from its button and at a point. */
function items(): ReactNode {
  return (
    <>
      <MenuItem onSelect={rename}>Rename</MenuItem>
      <MenuItem onSelect={duplicate}>Duplicate</MenuItem>
      <MenuSeparator />
      <MenuItem onSelect={remove} variant="destructive">
        Delete the voice
      </MenuItem>
    </>
  );
}

/** Three dots, the icon of "more", 16 px. */
function dots(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="currentColor"
      viewBox="0 0 16 16"
    >
      <path d="M2 8a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm5 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm5 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0Z" />
    </svg>
  );
}

/** The button of the row, which opens the same items: a right click is never the only way. */
function button(): ReactNode {
  const trigger = (
    <IconButton label="Options of Tâm’s voice" size="sm">
      {dots()}
    </IconButton>
  );
  return (
    <Menu align="end" trigger={trigger}>
      {items()}
    </Menu>
  );
}

/** A row whose items open where the user right-clicks it, and from its button. */
function MenuAtAPoint(): ReactNode {
  const [point, setPoint] = useState<DOMPoint>();
  return (
    <div
      className="flex w-full max-w-72 items-center justify-between rounded-lg border border-border py-2 ps-4 pe-2 text-sm"
      onContextMenu={(event: MouseEvent) => {
        event.preventDefault();
        setPoint(new DOMPoint(event.clientX, event.clientY));
      }}
    >
      Tâm’s voice
      {button()}
      <ContextMenu
        label="Tâm’s voice"
        onClose={() => {
          setPoint(undefined);
        }}
        point={point}
      >
        {items()}
      </ContextMenu>
    </div>
  );
}

export { MenuAtAPoint };
