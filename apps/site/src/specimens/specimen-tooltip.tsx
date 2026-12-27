import type { ReactElement, ReactNode } from "react";
import { Button } from "@lynstack/gom-react/button";
import { tooltipRecipe } from "@lynstack/gom-react/tooltip";

/** The classes of a tooltip's parts, as its recipe gives them. */
type Parts = ReturnType<typeof tooltipRecipe>;

/**
 * The arrow of the box, as Ark UI places it for a box over its control:
 * a square at the middle of the box's bottom edge, turned to point down.
 */
function arrowOf(parts: Parts): ReactElement {
  return (
    <span
      className={`${parts.arrow} absolute start-1/2 -bottom-1 size-(--arrow-size) -translate-x-1/2`}
      data-part="arrow"
    >
      <span
        className={`${parts.arrowTip} absolute inset-0 rotate-225 bg-(--arrow-background)`}
        data-part="arrow-tip"
      />
    </span>
  );
}

/** The words of a tooltip that stands still: what it says, and the control it describes. */
interface TooltipWords {
  readonly content: string;
  readonly control: string;
  /** The look of the control: `destructive` for what deletes. */
  readonly variant: "destructive" | "outline" | "primary";
}

/** The words of the tooltip that the anatomy draws. */
const SAVED: TooltipWords = {
  content: "Saved 2 minutes ago",
  control: "Save",
  variant: "outline",
};

/**
 * A tooltip standing still: each part wears the classes of the recipe
 * and carries its name, over the control it describes. A real one shows
 * while the control is pointed at; this one stays, and answers nothing.
 * With no words it is the one the anatomy draws.
 */
function SpecimenTooltip(props: { readonly words?: TooltipWords }): ReactNode {
  const { words = SAVED } = props;
  const parts = tooltipRecipe();
  return (
    <div className="flex flex-col items-center gap-2.5" inert>
      <div className={parts.positioner} data-part="positioner">
        <div className={parts.content} data-part="content">
          {arrowOf(parts)}
          {words.content}
        </div>
      </div>
      <Button variant={words.variant}>{words.control}</Button>
    </div>
  );
}

export { SpecimenTooltip };
export type { TooltipWords };
