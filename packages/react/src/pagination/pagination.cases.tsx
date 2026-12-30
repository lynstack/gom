import { Pagination } from "@lynstack/gom-react/pagination";
import type { PaginationProps } from "@lynstack/gom-react/pagination";
import type { ReactNode } from "react";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { PaginationAList } from "./examples/a-list.tsx";
import { PaginationForSteps } from "./examples/for-steps.tsx";
import { PaginationLinks } from "./examples/links.tsx";
import { PaginationNarrow } from "./examples/narrow.tsx";
import { PaginationSizes } from "./examples/sizes.tsx";

/** Where a case is in its pages, how tall it is, and the name that tells it from the others on the page of every case. */
type Place = Pick<PaginationProps, "label" | "page" | "pageCount" | "size">;

/** The address of a page of a case: the page itself, so that a press leads nowhere else. */
function hrefOf(page: number): string {
  return `#trang-${page}`;
}

/** The pages of `place`, as links that a server can draw. */
function pagesOf(place: Place): ReactNode {
  return (
    <Pagination
      className="justify-center"
      label={place.label}
      nextLabel="Trang sau"
      page={place.page}
      pageCount={place.pageCount}
      pageHref={hrefOf}
      pageLabel={(page: number) => `Trang ${page}`}
      previousLabel="Trang trước"
      size={place.size}
    />
  );
}

const cases: Cases = [
  exampleOf("a-list", <PaginationAList />),
  exampleOf("sizes", <PaginationSizes />),
  exampleOf("links", <PaginationLinks />),
  exampleOf("narrow", <PaginationNarrow />),
  exampleOf("for-steps", <PaginationForSteps />),
  caseOf(
    "first",
    pagesOf({ label: "Các trang, ở đầu", page: 1, pageCount: 24 }),
  ),
  caseOf(
    "middle",
    pagesOf({ label: "Các trang, ở giữa", page: 12, pageCount: 24 }),
  ),
  caseOf(
    "last",
    pagesOf({ label: "Các trang, ở cuối", page: 24, pageCount: 24 }),
  ),
  caseOf("few", pagesOf({ label: "Ít trang", page: 2, pageCount: 4 })),
  caseOf(
    "small",
    pagesOf({
      label: "Các trang, cỡ nhỏ",
      page: 12,
      pageCount: 24,
      size: "sm",
    }),
  ),
  caseOf(
    "thousands",
    pagesOf({ label: "Hàng nghìn trang", page: 1042, pageCount: 2480 }),
  ),
];

export { cases };
