import type { ReactNode } from "react";

/** The arrow of an item that opens a menu of more: a shape, which its item's state names. */
function ArrowIcon(props: { readonly className: string }): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className={props.className}
      data-part="indicator"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="m6 4 4 4-4 4" />
    </svg>
  );
}

export { ArrowIcon };
