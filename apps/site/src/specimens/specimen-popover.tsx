import type { ReactElement, ReactNode } from "react";
import { Button } from "@lynstack/gom-react/button";
import { popoverRecipe } from "@lynstack/gom-react/popover";
import { textFieldRecipe } from "@lynstack/gom-react/text-field";

/** The classes of a popover's parts, as its recipe gives them. */
type Parts = ReturnType<typeof popoverRecipe>;

/**
 * The arrow of the box, as Ark UI places it for a box under its button:
 * a square on the box's top edge, under the middle of the button, turned
 * to point up.
 */
function arrowOf(parts: Parts): ReactElement {
  return (
    <span
      className={`${parts.arrow} absolute start-8 -top-1 size-(--arrow-size)`}
      data-part="arrow"
    >
      <span
        className={`${parts.arrowTip} absolute inset-0 rotate-45 bg-(--arrow-background)`}
        data-part="arrow-tip"
      />
    </span>
  );
}

/** The words of a popover that stands still, and the look of the button that opens it. */
interface PopoverWords {
  readonly button: string;
  readonly description?: string;
  readonly title: string;
  /** The look of the button: `destructive` for what deletes. */
  readonly variant: "destructive" | "outline";
}

/** The words of the popover that the anatomy draws. */
const SHARE: PopoverWords = {
  button: "Share",
  description: "They can listen, and cannot change it.",
  title: "Share the voice",
  variant: "outline",
};

/** What the popover of the anatomy holds: one field, drawn from its recipe, and its button. */
function fieldOf(): ReactElement {
  const field = textFieldRecipe();
  return (
    <>
      <div className={field.root}>
        <span className={field.label}>Their email</span>
        <span className={`${field.input} h-10`} />
      </div>
      <Button className="self-end" variant="primary">
        Send the invitation
      </Button>
    </>
  );
}

/** The title and the description of the box. */
function headingOf(parts: Parts, words: PopoverWords): ReactElement {
  return (
    <div className={parts.heading} data-part="heading">
      <h2 className={parts.title} data-part="title">
        {words.title}
      </h2>
      {words.description !== undefined && (
        <p className={parts.description} data-part="description">
          {words.description}
        </p>
      )}
    </div>
  );
}

/** What the app puts in the box. */
function bodyOf(parts: Parts, children: ReactNode): ReactElement {
  return (
    <div className={parts.body} data-part="body">
      {children}
    </div>
  );
}

/**
 * A popover standing still: each part wears the classes of the recipe
 * and carries its name, under the button that opens it. A real one
 * floats beside its button; this one stays, and answers nothing. With no
 * words it is the one the anatomy draws.
 */
function SpecimenPopover(props: {
  readonly children?: ReactNode;
  readonly words?: PopoverWords;
}): ReactNode {
  const { children = fieldOf(), words = SHARE } = props;
  const parts = popoverRecipe();
  return (
    <div className="flex max-w-full min-w-0 flex-col items-start gap-2.5" inert>
      <Button variant={words.variant}>{words.button}</Button>
      <div className={`${parts.positioner} max-w-full`} data-part="positioner">
        <div className={`${parts.content} max-w-full!`} data-part="content">
          {arrowOf(parts)}
          {headingOf(parts, words)}
          {bodyOf(parts, children)}
        </div>
      </div>
    </div>
  );
}

export { SpecimenPopover };
export type { PopoverWords };
