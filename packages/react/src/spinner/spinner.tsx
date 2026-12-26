import type { ReactNode, Ref } from "react";
import type { SpinnerSize } from "@lynstack/gom-core/spinner";
import { spinnerRecipe } from "@lynstack/gom-core/spinner";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a Spinner. */
interface SpinnerProps extends DataAttributes {
  /**
   * Its width and height, which match the icon it replaces: `sm`, 14 px,
   * in a badge; `md`, 16 px, in a button and next to a line of text;
   * `lg`, 20 px, in an icon button of size `md` or `lg` and in a banner.
   *
   * @default "md"
   */
  readonly size?: SpinnerSize | undefined;
  /** Classes for layout only: a margin, or a position in a row or a grid. */
  readonly className?: string | undefined;
  /** The `id` of the `<svg>`. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the `<svg>`, to measure it or to find it. */
  readonly ref?: Ref<SVGSVGElement> | undefined;
}

/**
 * An indeterminate loading indicator: a ring that spins while work of
 * unknown duration is in progress. Always place it next to text that
 * says what is loading: it is hidden from screen readers, and it does
 * not spin with reduced motion. It takes the color of the text around
 * it.
 */
function Spinner(props: SpinnerProps): ReactNode {
  const { className, size } = props;
  return (
    <svg
      {...dataAttributesOf(props)}
      aria-hidden="true"
      className={spinnerRecipe({ className, size })}
      fill="none"
      id={props.id}
      ref={props.ref}
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2"
      viewBox="0 0 16 16"
    >
      <circle cx="8" cy="8" opacity="0.25" r="6" />
      <path d="M8 2a6 6 0 0 1 6 6" />
    </svg>
  );
}

export { Spinner };
export type { SpinnerProps };
export { spinnerRecipe } from "@lynstack/gom-core/spinner";
export type { SpinnerSize } from "@lynstack/gom-core/spinner";
