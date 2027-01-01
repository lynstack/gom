"use client";

import { NOT_DESCRIBED, RowTooltip } from "./row-tooltip.tsx";
import type { ReactNode } from "react";
import { sidebarRecipe } from "@lynstack/gom-core/sidebar";
import { use } from "react";

import { OfSidebar } from "./sidebar-context.ts";
import { PanelIcon } from "#src/icons/panel.tsx";
import { RowInside } from "./row-inside.tsx";

/**
 * The button that collapses a sidebar and expands it again, where the
 * sidebar has one. It stays where it is as the width changes, so that the
 * same place undoes a press.
 */
function CollapseButton(): ReactNode {
  const { collapse, collapsed } = use(OfSidebar);
  if (collapse === undefined) {
    return undefined;
  }
  const classNames = sidebarRecipe({ collapsed });
  const inside = (
    <RowInside classNames={classNames} icon={<PanelIcon />}>
      {collapse.label}
    </RowInside>
  );
  return (
    <div className={classNames.collapse} data-part="collapse">
      <RowTooltip name={collapse.label}>
        <button
          {...NOT_DESCRIBED}
          className={classNames.item}
          data-part="item"
          onClick={collapse.handlePress}
          type="button"
        >
          {inside}
        </button>
      </RowTooltip>
    </div>
  );
}

export { CollapseButton };
