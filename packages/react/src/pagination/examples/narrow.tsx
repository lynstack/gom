"use client";

import { Pagination } from "@lynstack/gom-react/pagination";
import type { ReactNode } from "react";
import { useState } from "react";

/** The page that is shown at first. */
const OPENS_AT = 12;

/** In a narrow place, the number of the current page stands in for the pages. */
function PaginationNarrow(): ReactNode {
  const [page, setPage] = useState(OPENS_AT);
  return (
    <div className="w-full max-w-72 rounded-2xl border border-border p-2">
      <Pagination
        className="justify-center"
        label="Pages of notes"
        nextLabel="Next page"
        onPageChange={setPage}
        page={page}
        pageCount={24}
        pageLabel={(one) => `Page ${one}`}
        previousLabel="Previous page"
      />
    </div>
  );
}

export { PaginationNarrow };
