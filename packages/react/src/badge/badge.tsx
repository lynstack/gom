import type { ComponentProps, ReactNode } from "react";
import type { BadgeVariant } from "@lynstack/gom-core/badge";
import { badgeRecipe } from "@lynstack/gom-core/badge";

/** The props of a `<span>`, with the variant of a Badge. */
interface BadgeProps extends Omit<ComponentProps<"span">, "children"> {
  /**
   * The label, with your own icon before it if you have one. A count
   * alone tells a screen reader user nothing about what it counts: add
   * visually hidden text inside the badge, or hide the badge where the
   * control around it already announces the count.
   */
  readonly children: ReactNode;
  /**
   * The meaning of the badge, shown by its color.
   *
   * @default "neutral"
   */
  readonly variant?: BadgeVariant | undefined;
  /**
   * Shows the edge of the badge, in the color of its variant, for a
   * status that must be seen among other text.
   *
   * @default false
   */
  readonly outlined?: boolean | undefined;
  /** Classes for layout only: a margin, or a position in a row or a grid. */
  readonly className?: string | undefined;
}

/**
 * A short label for the status, the category or the count of the item
 * next to it. It is not interactive: it receives no click and no focus,
 * and a change to it is not announced. To style another element as a
 * badge, put `badgeRecipe` on it.
 */
function Badge(props: BadgeProps): ReactNode {
  const { children, className, outlined, variant, ...rest } = props;
  return (
    <span {...rest} className={badgeRecipe({ className, outlined, variant })}>
      {children}
    </span>
  );
}

export { Badge };
export type { BadgeProps };
export { badgeRecipe } from "@lynstack/gom-core/badge";
export type { BadgeVariant } from "@lynstack/gom-core/badge";
