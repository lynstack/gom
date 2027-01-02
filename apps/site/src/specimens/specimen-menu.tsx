import type { ReactElement, ReactNode } from "react";
import { checkIcon, chevronRightIcon } from "@/chrome/icons.tsx";
import { Kbd } from "@lynstack/gom-react/kbd";
import { menuRecipe } from "@lynstack/gom-react/menu";

/** The classes of a menu's parts, as its recipe gives them. */
type Parts = ReturnType<typeof menuRecipe>;

/** The choices under a heading: the one that holds has the check at its end. */
function choicesOf(parts: Parts): ReactElement {
  return (
    <div>
      <div className={parts.itemGroupLabel} data-part="item-group-label">
        Language
      </div>
      <div className={parts.item} data-part="item">
        English
        <span className={parts.itemIndicator} data-part="item-indicator">
          {checkIcon()}
        </span>
      </div>
      <div className={parts.item}>Tiếng Việt</div>
    </div>
  );
}

/** An item that says which keys do the same, here on a touch screen too. */
function actionOf(parts: Parts): ReactElement {
  return (
    <div className={parts.item}>
      Duplicate
      <span
        className={`${parts.shortcut} pointer-coarse:flex!`}
        data-part="shortcut"
      >
        <Kbd>D</Kbd>
      </span>
    </div>
  );
}

/**
 * A menu standing still, for its anatomy: each part wears the classes of
 * the recipe and carries its name. A real one floats beside its button;
 * this one stays in its frame, and answers nothing.
 */
function SpecimenMenu(): ReactNode {
  const parts = menuRecipe();
  return (
    <div className={parts.positioner} data-part="positioner" inert>
      <div className={parts.content} data-part="content">
        {choicesOf(parts)}
        <div className={parts.separator} data-part="separator" />
        {actionOf(parts)}
        <div className={parts.item}>
          Move to folder
          {chevronRightIcon(parts.indicator)}
        </div>
      </div>
    </div>
  );
}

export { SpecimenMenu };
