import { Pagination } from "@lynstack/gom-react/pagination";
import type { ReactNode } from "react";

/** Each page has an address, so each is a link: it opens in a new tab, and the browser goes back to it. */
function PaginationLinks(): ReactNode {
  return (
    <Pagination
      className="justify-center"
      label="Pages of articles"
      nextLabel="Next page"
      page={2}
      pageCount={12}
      pageHref={(one) => `?page=${one}`}
      pageLabel={(one) => `Page ${one}`}
      previousLabel="Previous page"
    />
  );
}

export { PaginationLinks };
