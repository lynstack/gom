import type { PageSlot, PaginationPart } from "@lynstack/gom-core/pagination";
import type { ReactNode } from "react";
import { pageSlots } from "@lynstack/gom-core/pagination";

import { PageControl } from "./page-control.tsx";
import { PaginationIcon } from "./pagination-icons.tsx";
import type { Way } from "./page-control.tsx";

/** Where the user is in the pages, and the classes of the parts that show it. */
interface PlaceProps {
  readonly classNames: Readonly<Record<PaginationPart, string>>;
  readonly page: number;
  readonly pageCount: number;
}

/** What a PageList takes: the place, the name of each page, and the way to it. */
interface PageListProps extends PlaceProps {
  readonly labelOf: (page: number) => string;
  readonly wayTo: (page: number) => Way;
}

/** What stands for the pages left out: three dots, which a screen reader does not read. */
function gapOf(slot: string, className: string): ReactNode {
  return (
    <li
      aria-hidden="true"
      className={className}
      data-part="ellipsis"
      key={slot}
    >
      <PaginationIcon shape="gap" />
    </li>
  );
}

/** The pages of a pagination as a list, each found again by its number, so that the focus stays on it as the others move. */
function PageList(props: PageListProps): ReactNode {
  const { classNames, page } = props;
  return (
    <ul className={classNames.list} data-part="list">
      {pageSlots(page, props.pageCount).map((slot: PageSlot): ReactNode =>
        typeof slot === "number" ? (
          <li key={slot}>
            <PageControl
              className={classNames.item}
              current={slot === page}
              label={props.labelOf(slot)}
              part="item"
              way={props.wayTo(slot)}
            >
              {slot}
            </PageControl>
          </li>
        ) : (
          gapOf(slot, classNames.ellipsis)
        ),
      )}
    </ul>
  );
}

/** The number of the current page and how many there are, which stand in for the pages where there is no room for them. */
function statusOf(place: PlaceProps): ReactNode {
  const { classNames, page, pageCount } = place;
  return (
    <span className={classNames.status} data-part="status">
      {`${page} `}
      <span className={classNames.total} data-part="total">
        {`/ ${pageCount}`}
      </span>
    </span>
  );
}

export { PageList, statusOf };
