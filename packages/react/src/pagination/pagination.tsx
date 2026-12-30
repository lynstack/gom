import type { ReactNode, Ref } from "react";
import { pageWithin, paginationRecipe } from "@lynstack/gom-core/pagination";
import type { PaginationSize } from "@lynstack/gom-core/pagination";

import { PageList, statusOf } from "./page-list.tsx";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { PageControl } from "./page-control.tsx";
import { PaginationIcon } from "./pagination-icons.tsx";
import type { Way } from "./page-control.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a Pagination, but for the rule that a press must lead somewhere. */
interface PaginationBaseProps extends DataAttributes {
  /**
   * The accessible name of the navigation, which is not visible. It says
   * what the pages are of: "Pages of invoices".
   */
  readonly label: string;
  /**
   * The current page, from 1. A number outside the pages is taken to the
   * nearer end, and what is no number to 1, so a number from an address
   * is safe to pass.
   */
  readonly page: number;
  /** How many pages there are. With one or none, nothing is rendered. */
  readonly pageCount: number;
  /**
   * Called with the page that the user selects, from 1. Set `page` from
   * it. It is not called for the current page.
   */
  readonly onPageChange?: ((page: number) => void) | undefined;
  /**
   * The address of a page. Each page is then a link, which the user can
   * open in a new tab. With `onPageChange` too, a plain press calls that
   * in place of loading the address, for the router of your app.
   */
  readonly pageHref?: ((page: number) => string) | undefined;
  /** The accessible name of a page: `(page) => "Page " + page`. */
  readonly pageLabel: (page: number) => string;
  /** The accessible name of the arrow to the page before, also shown in its tooltip. */
  readonly previousLabel: string;
  /** The accessible name of the arrow to the page after, also shown in its tooltip. */
  readonly nextLabel: string;
  /**
   * The height: 40 px for `md`, 32 px for `sm`. On touch screens
   * (`pointer: coarse`) both are 44 px.
   *
   * @default "md"
   */
  readonly size?: PaginationSize | undefined;
  /**
   * Classes for layout only: margin, and where the row stands in the
   * width, `justify-center` or `justify-end`.
   */
  readonly className?: string | undefined;
  /** The `id` of the `<nav>`. Without it, the element has none. */
  readonly id?: string | undefined;
  /** A ref to the `<nav>` that contains the pages. */
  readonly ref?: Ref<HTMLElement> | undefined;
}

/** A press must lead somewhere: to your app, to an address, or to both. */
type PaginationMoveProps =
  | { readonly onPageChange: (page: number) => void }
  | { readonly pageHref: (page: number) => string };

/** The props of a Pagination: the pages, what a press does, and its words. */
type PaginationProps = PaginationBaseProps & PaginationMoveProps;

/** The most pages that fit a phone 320 px wide, each 44 px, between the arrows. */
const FEW = 4;

/** How a control that leads to `page` does it, as the app asked: by an address, by a call, or by both. */
function wayOf(props: PaginationProps, page: number | undefined): Way {
  const { onPageChange, pageHref } = props;
  return {
    href: page === undefined ? undefined : pageHref?.(page),
    link: pageHref !== undefined,
    onPageChange,
    page,
  };
}

/** An arrow at one end of the row: where it points, the page there, and its classes. */
interface Arrow {
  readonly className: string;
  readonly page: number;
  readonly to: "next" | "previous";
}

/** The arrow to its page, or to none past the end of the pages. */
function arrowOf(props: PaginationProps, arrow: Arrow): ReactNode {
  const { className, page, to } = arrow;
  const next = to === "next";
  const within = page >= 1 && page <= props.pageCount;
  return (
    <PageControl
      className={className}
      label={next ? props.nextLabel : props.previousLabel}
      part={next ? "next-trigger" : "prev-trigger"}
      tooltip
      way={wayOf(props, within ? page : undefined)}
    >
      <PaginationIcon shape={to} />
    </PageControl>
  );
}

/**
 * The pages of a list too long for one: the first, the last and those
 * around the current one, between an arrow to the page before and one to
 * the page after. In a container narrower than 480 px the pages give way
 * to the number of the current one, `12 / 24`. It only shows where the
 * user is and asks for another page: your app renders the list.
 */
function Pagination(props: PaginationProps): ReactNode {
  const { pageCount } = props;
  if (!(pageCount > 1)) {
    return undefined;
  }
  const page = pageWithin(props.page, pageCount);
  const classNames = paginationRecipe({
    classNames: { root: props.className },
    few: pageCount <= FEW,
    size: props.size,
  });
  return (
    <nav
      {...dataAttributesOf(props)}
      aria-label={props.label}
      className={classNames.root}
      data-part="root"
      id={props.id}
      ref={props.ref}
    >
      <div className={classNames.body} data-part="body">
        {arrowOf(props, {
          className: classNames.prevTrigger,
          page: page - 1,
          to: "previous",
        })}
        <PageList
          classNames={classNames}
          labelOf={props.pageLabel}
          page={page}
          pageCount={pageCount}
          wayTo={(to: number) => wayOf(props, to)}
        />
        {pageCount <= FEW
          ? undefined
          : statusOf({ classNames, page, pageCount })}
        {arrowOf(props, {
          className: classNames.nextTrigger,
          page: page + 1,
          to: "next",
        })}
      </div>
    </nav>
  );
}

export { Pagination };
export type { PaginationProps };
