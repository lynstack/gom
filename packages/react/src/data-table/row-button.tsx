"use client";

import type { MenuTarget } from "./use-table-menu.ts";
import { MoreIcon } from "#src/icons/more.tsx";
import type { ReactNode } from "react";
import { iconButtonRecipe } from "@lynstack/gom-core/icon-button";

/** The classes of the button, the same for every row. */
const BUTTON = iconButtonRecipe({ size: "sm" });

/** What a RowButton takes: its name, whether its menu is open, and what the menu is told of it. */
interface RowButtonProps {
  readonly label: string;
  readonly onPress: (target: MenuTarget) => void;
  readonly open: boolean;
  readonly target: MenuTarget;
}

/** The button that opens the menu of a row. */
function RowButton(props: RowButtonProps): ReactNode {
  const { onPress, target } = props;
  return (
    <button
      aria-expanded={props.open}
      aria-haspopup="menu"
      aria-label={props.label}
      className={BUTTON}
      data-part="row-trigger"
      id={target.button}
      onClick={() => {
        onPress(target);
      }}
      type="button"
    >
      <MoreIcon />
    </button>
  );
}

export { RowButton };
