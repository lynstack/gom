import type { ReactNode } from "react";
import type { ToastVariant } from "@lynstack/gom-core/toast";

/** A mark as it is drawn: its shape, how wide the edge that rounds the shape's corners is, and its sign. */
interface Mark {
  readonly edge: number;
  readonly shape: string;
  readonly sign: string;
}

/** A circle of 18 px in a square of 20 px. */
const CIRCLE = "M10 1a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z";

/**
 * The mark of each variant, in a square of 20 px: a check in a circle,
 * an exclamation mark in a triangle, and one in a circle. `neutral` has
 * none.
 */
const MARKS: Readonly<Record<ToastVariant, Mark | undefined>> = {
  destructive: { edge: 0, shape: CIRCLE, sign: "M10 5.6v5M10 14v.01" },
  neutral: undefined,
  success: { edge: 0, shape: CIRCLE, sign: "m6 10.4 2.7 2.7L14 7" },
  warning: {
    edge: 2,
    shape: "M10 2.6 18.4 17.2H1.6Z",
    sign: "M10 8v3.6M10 14.4v.01",
  },
};

/**
 * The sign of a toast's variant: a solid shape, which its classes fill,
 * with its sign in the color of their text. It is a shape, hidden from a
 * screen reader: the words say what happened.
 */
function ToastMark(props: {
  readonly className: string;
  readonly variant: ToastVariant;
}): ReactNode {
  const mark = MARKS[props.variant];
  return (
    mark !== undefined && (
      <svg
        aria-hidden="true"
        className={props.className}
        data-part="mark"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 20 20"
      >
        <path d={mark.shape} strokeWidth={mark.edge} />
        <path
          d={mark.sign}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        />
      </svg>
    )
  );
}

export { ToastMark };
