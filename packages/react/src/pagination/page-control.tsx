"use client";

import type { MouseEvent, ReactElement, ReactNode } from "react";

import { TooltipBox } from "#src/shared/tooltip-box.tsx";

/** Where a control of a pagination leads, and how. */
interface Way {
  /** The address of the page, for a link. */
  readonly href?: string | undefined;
  /** Whether the control is a link, also where there is no page to lead to. */
  readonly link: boolean;
  /** What to do with a press, when the app shows the page itself. */
  readonly onPageChange?: ((page: number) => void) | undefined;
  /** The page it leads to, or nothing past an end of the pages. */
  readonly page?: number | undefined;
}

/** What a PageControl takes: where it leads, its name, and how it looks. */
interface PageControlProps {
  /** The number of the page, or the arrow. */
  readonly children: ReactNode;
  readonly className: string;
  /** Whether it stands for the page that is shown. */
  readonly current?: boolean | undefined;
  /** The accessible name. */
  readonly label: string;
  /** The name of its part, as the page carries it. */
  readonly part: string;
  /** Whether it shows an icon alone, whose name is then in a tooltip. */
  readonly tooltip?: boolean | undefined;
  readonly way: Way;
}

/** Whether a press on a link asks the browser for another tab or window, or to save what it leads to. */
function asksTheBrowser(event: MouseEvent): boolean {
  return event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
}

/** What a press on the control does: the browser follows a link, unless the app shows the page itself. */
function pressOf(props: PageControlProps): (event: MouseEvent) => void {
  const { current, way } = props;
  const { link, onPageChange, page } = way;
  return (event: MouseEvent): void => {
    if (page === undefined) {
      event.preventDefault();
    } else if (onPageChange !== undefined && !(link && asksTheBrowser(event))) {
      event.preventDefault();
      if (current !== true) {
        onPageChange(page);
      }
    }
  };
}

/** The element of the control, a link or a button. */
function elementOf(props: PageControlProps): ReactElement {
  const ended = props.way.page === undefined;
  const shared = {
    "aria-current": props.current === true ? ("page" as const) : undefined,
    // The words of its tooltip are its name, which would be read twice.
    "aria-describedby": props.tooltip === true ? "" : undefined,
    "aria-disabled": ended ? true : undefined,
    "aria-label": props.label,
    className: props.className,
    "data-part": props.part,
    onClick: pressOf(props),
  };
  if (!props.way.link) {
    return (
      <button {...shared} type="button">
        {props.children}
      </button>
    );
  }
  // With no address, an `<a>` is no link and takes no focus by itself.
  const atAnEnd = ended ? ({ role: "link", tabIndex: 0 } as const) : {};
  return (
    <a {...shared} {...atAnEnd} href={props.way.href}>
      {props.children}
    </a>
  );
}

/**
 * One control of a pagination: a link where the pages have addresses, and
 * a button where they have none. Past an end of the pages it stays where
 * it is and keeps the focus, exposed as disabled, so that a user who
 * presses it again at the last page does not lose their place.
 */
function PageControl(props: PageControlProps): ReactNode {
  return props.tooltip === true ? (
    <TooltipBox content={props.label} named>
      {elementOf(props)}
    </TooltipBox>
  ) : (
    elementOf(props)
  );
}

export { PageControl };
export type { Way };
