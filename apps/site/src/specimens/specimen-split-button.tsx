import type { MenuLine } from "@/specimens/specimen-menu-list.tsx";
import type { ReactNode } from "react";
import { SpecimenMenuList } from "@/specimens/specimen-menu-list.tsx";
import { chevronDownIcon } from "@/chrome/icons.tsx";
import { splitButtonRecipe } from "@lynstack/gom-react/split-button";

/**
 * A split button standing still with its menu open, so that what stands
 * behind the arrow is seen: each part wears the classes of the recipe.
 */
function SpecimenSplitButton(props: {
  readonly lines: readonly MenuLine[];
}): ReactNode {
  const parts = splitButtonRecipe({ variant: "primary" });
  return (
    <div className="flex flex-col items-end gap-1.5" inert>
      <div className={parts.root} data-part="root">
        <span className={parts.actionTrigger} data-part="action-trigger">
          Copy link
        </span>
        <span
          aria-expanded="true"
          className={parts.trigger}
          data-part="trigger"
        >
          {chevronDownIcon()}
        </span>
      </div>
      <SpecimenMenuList lines={props.lines} />
    </div>
  );
}

export { SpecimenSplitButton };
