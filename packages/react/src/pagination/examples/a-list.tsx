"use client";

import { Pagination } from "@lynstack/gom-react/pagination";
import type { ReactNode } from "react";
import { useState } from "react";

const RECORDINGS = 142;
const ON_A_PAGE = 6;

/** The pages of a list: your app keeps the page, renders its items and says which they are. */
function PaginationAList(): ReactNode {
  const [page, setPage] = useState(1);
  const last = Math.min(page * ON_A_PAGE, RECORDINGS);
  return (
    <div className="flex w-full items-center gap-4">
      <p className="shrink-0 text-sm text-muted-foreground tabular-nums">
        {(page - 1) * ON_A_PAGE + 1}–{last} of {RECORDINGS}
      </p>
      <Pagination
        className="justify-end"
        label="Pages of recordings"
        nextLabel="Next page"
        onPageChange={setPage}
        page={page}
        pageCount={Math.ceil(RECORDINGS / ON_A_PAGE)}
        pageLabel={(one) => `Page ${one}`}
        previousLabel="Previous page"
      />
    </div>
  );
}

export { PaginationAList };
