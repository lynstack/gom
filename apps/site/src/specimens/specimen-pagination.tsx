import type { ReactElement, ReactNode } from "react";
import { paginationRecipe } from "@lynstack/gom-react/pagination";

/** The classes of a pagination's parts, as its recipe gives them. */
type Parts = ReturnType<typeof paginationRecipe>;

/** The shapes of a pagination: the page before, the page after, and the pages left out. */
const SHAPES = {
  gap: "M4 8h.01M8 8h.01M12 8h.01",
  next: "m6 4 4 4-4 4",
  previous: "m10 4-4 4 4 4",
} as const;

/** A shape of a pagination, which its part sizes. */
function shape(name: keyof typeof SHAPES): ReactElement {
  return (
    <svg
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={name === "gap" ? "2" : "1.5"}
      viewBox="0 0 16 16"
    >
      <path d={SHAPES[name]} />
    </svg>
  );
}

/** Hides a page on a phone, which has room for the first and the last alone. */
const ROOMY = "max-sm:hidden";

/** Hides the last page, and narrows the gaps, on the narrowest phone. */
const ROOMIER = "max-[22rem]:hidden";
const TIGHT = "mx-auto max-[22rem]:gap-0.5!";

const SECOND_PAGE = 2;
const LAST_PAGE = 12;

/** One page of the list, in a line with the classes `line`. */
function pageOf(parts: Parts, page: number, line: string): ReactElement {
  return (
    <li className={line}>
      <span
        aria-current={page === 1 ? "page" : undefined}
        className={parts.item}
        data-part="item"
      >
        {page}
      </span>
    </li>
  );
}

/** The pages by their numbers, which a real one shows where there is room, and this one on any screen. */
function listOf(parts: Parts): ReactElement {
  return (
    <ul className={`${parts.list} flex!`} data-part="list">
      {pageOf(parts, 1, "")}
      {pageOf(parts, SECOND_PAGE, ROOMY)}
      <li className={parts.ellipsis} data-part="ellipsis">
        {shape("gap")}
      </li>
      {pageOf(parts, LAST_PAGE, ROOMIER)}
    </ul>
  );
}

/** The number of the page, which stands in for the list where there is no room for it. */
function statusOf(parts: Parts): ReactElement {
  return (
    <span className={parts.status} data-part="status">
      {"1 "}
      <span className={parts.total} data-part="total">
        {`/ ${LAST_PAGE}`}
      </span>
    </span>
  );
}

/** One row, between its arrows. */
function rowOf(parts: Parts, middle: Readonly<ReactElement>): ReactElement {
  return (
    <div className={parts.root} data-part="root">
      <div className={parts.body} data-part="body">
        <span className={parts.prevTrigger} data-part="prev-trigger">
          {shape("previous")}
        </span>
        {middle}
        <span className={parts.nextTrigger} data-part="next-trigger">
          {shape("next")}
        </span>
      </div>
    </div>
  );
}

/**
 * A pagination standing still in both of its forms, one over the other:
 * with its pages, and with the number of the page in their place. A real
 * one shows one of the two, by the width it is given.
 */
function SpecimenPagination(): ReactNode {
  const wide = paginationRecipe({
    classNames: { body: TIGHT, root: "max-w-80" },
    size: "sm",
  });
  const narrow = paginationRecipe({
    classNames: { body: "mx-auto", root: "max-w-48" },
    size: "sm",
  });
  return (
    <div className="grid w-full justify-items-center gap-10" inert>
      {rowOf(wide, listOf(wide))}
      {rowOf(narrow, statusOf(narrow))}
    </div>
  );
}

export { SpecimenPagination };
