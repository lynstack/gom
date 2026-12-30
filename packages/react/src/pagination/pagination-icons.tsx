import type { ReactNode } from "react";

/** The shapes of a pagination, by what each stands for: the page before, the page after, and the pages left out. */
const SHAPES = {
  gap: "M4 8h.01M8 8h.01M12 8h.01",
  next: "m6 4 4 4-4 4",
  previous: "m10 4-4 4 4 4",
} as const;

/** A shape of a pagination, which its part sizes. */
function PaginationIcon(props: {
  readonly shape: keyof typeof SHAPES;
}): ReactNode {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={props.shape === "gap" ? "2" : "1.5"}
      viewBox="0 0 16 16"
    >
      <path d={SHAPES[props.shape]} />
    </svg>
  );
}

export { PaginationIcon };
