import {
  GLAZES,
  GLAZE_PAGES,
  pagesColumn,
} from "@/specimens/sidebar-columns.tsx";
import type { ReactElement, ReactNode } from "react";
import { listOf } from "@/specimens/specimen-sidebar-rows.tsx";
import { popoverRecipe } from "@lynstack/gom-react/popover";
import { sidebarRecipe } from "@lynstack/gom-react/sidebar";

/** The pages of a row in the popover beside it, once the sidebar is collapsed. */
function popoverOf(): ReactElement {
  const popover = popoverRecipe({ padding: "none", size: "sm" });
  const nested = sidebarRecipe({ nested: true });
  return (
    <div className={`${popover.content} mt-28 max-w-full min-w-0`}>
      <span className={nested.popoverLabel} data-part="popover-label">
        {GLAZES.name}
      </span>
      <div className={nested.popoverBody} data-part="popover-body">
        {listOf(nested, GLAZE_PAGES)}
      </div>
    </div>
  );
}

/**
 * A sidebar standing still, with its words, and beside it the same one
 * collapsed, with the pages of a row in their popover: each part is drawn
 * in one or the other. A real one is a sheet behind a button on a phone,
 * where this one is still a column.
 */
function SpecimenSidebar(): ReactNode {
  return (
    <div
      className="flex w-full flex-col items-start justify-center gap-10 md:flex-row"
      inert
    >
      {pagesColumn(false)}
      <div className="flex max-w-full min-w-0 items-start gap-2">
        {pagesColumn(true)}
        {popoverOf()}
      </div>
    </div>
  );
}

export { SpecimenSidebar };
