import type { ReactElement, ReactNode } from "react";
import { menuRecipe } from "@lynstack/gom-react/menu";

/** One line of a list that stands still: something to do, or the line between two sets. */
interface MenuLine {
  /** What the item says, or nothing for the line between two sets. */
  readonly says?: string;
  readonly variant?: "destructive" | "neutral";
}

/** One line of the list, in the classes of the part it is. */
function lineOf(line: MenuLine, at: number): ReactElement {
  return line.says === undefined ? (
    <div className={menuRecipe().separator} data-part="separator" key={at} />
  ) : (
    <div
      className={menuRecipe({ variant: line.variant }).item}
      data-part="item"
      key={at}
    >
      {line.says}
    </div>
  );
}

/**
 * The list of a menu standing still, with the items it is given: each
 * part wears the classes of the recipe. A real one floats beside its
 * button; this one stays where it is drawn, and answers nothing.
 */
function SpecimenMenuList(props: {
  readonly lines: readonly MenuLine[];
}): ReactNode {
  const parts = menuRecipe();
  return (
    <div className={parts.positioner} data-part="positioner" inert>
      <div className={parts.content} data-part="content">
        {props.lines.map((line: MenuLine, at: number) => lineOf(line, at))}
      </div>
    </div>
  );
}

export { SpecimenMenuList };
export type { MenuLine };
