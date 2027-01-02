import { ChevronRightIcon } from "#src/icons/chevron-right.tsx";
import type { ReactNode } from "react";

/** The chevron between two pages of a breadcrumb. A screen reader passes it: the list says the order. */
function BreadcrumbSeparator(props: { readonly className: string }): ReactNode {
  return (
    <span aria-hidden="true" className={props.className} data-part="separator">
      <ChevronRightIcon />
    </span>
  );
}

export { BreadcrumbSeparator };
