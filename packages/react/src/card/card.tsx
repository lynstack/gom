import type { CardPadding, CardVariant } from "@lynstack/gom-core/card";
import type { ComponentProps, ReactNode } from "react";
import { cardRecipe } from "@lynstack/gom-core/card";

/** The props of a `<div>`, with the variant and the padding of a Card. */
interface CardProps extends Omit<ComponentProps<"div">, "children"> {
  /** The content of the card: your own headings, text and controls. */
  readonly children: ReactNode;
  /**
   * What the card is: `plain`, a surface, or `field`, the border of the
   * text input it contains, which shows the focus ring of that input.
   *
   * @default "plain"
   */
  readonly variant?: CardVariant | undefined;
  /**
   * The padding around its content: 16 px for `md`, 12 px for `sm`, and
   * none for `none`.
   *
   * @default "md"
   */
  readonly padding?: CardPadding | undefined;
  /**
   * Classes for what the card does not set: its width, a margin, a
   * position in a row or a grid, and the layout of its content.
   */
  readonly className?: string | undefined;
}

/**
 * A container that groups related content and separates it from the
 * page: a surface with a border, rounded corners and padding, which sets
 * no layout. It is not interactive: it receives no click and no focus,
 * and has no role. With `variant="field"` it is the border of the
 * `<textarea>` or the `contenteditable` element it contains, and renders
 * the focus ring while that element has focus: give that text input an
 * accessible name, and no border and no outline of its own. To style
 * another element as a card, an `<li>`, a `<form>` or a `<section>`, put
 * `cardRecipe` on it.
 */
function Card(props: CardProps): ReactNode {
  const { children, className, padding, variant, ...rest } = props;
  return (
    <div {...rest} className={cardRecipe({ className, padding, variant })}>
      {children}
    </div>
  );
}

export { Card };
export type { CardProps };
export { cardRecipe } from "@lynstack/gom-core/card";
export type { CardPadding, CardVariant } from "@lynstack/gom-core/card";
