"use client";

import { Pagination } from "@lynstack/gom-react/pagination";
import type { ReactNode } from "react";
import { useState } from "react";

/** The page that is shown at first. */
const OPENS_AT = 5;

/** The two heights, 40 px and 32 px, which show the same page. */
function PaginationSizes(): ReactNode {
  const [page, setPage] = useState(OPENS_AT);
  return (
    <div className="grid w-full gap-4">
      <Pagination
        className="justify-center"
        label="Pages of photos"
        nextLabel="Next page"
        onPageChange={setPage}
        page={page}
        pageCount={9}
        pageLabel={(one) => `Page ${one}`}
        previousLabel="Previous page"
      />
      <Pagination
        className="justify-center"
        label="Pages of photos, small"
        nextLabel="Next page"
        onPageChange={setPage}
        page={page}
        pageCount={9}
        pageLabel={(one) => `Page ${one}`}
        previousLabel="Previous page"
        size="sm"
      />
    </div>
  );
}

export { PaginationSizes };
