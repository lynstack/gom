import type { BreadcrumbPlace } from "@lynstack/gom-core/breadcrumb";

/** A page above the current one: its name, and its address. */
interface BreadcrumbItem {
  /** The name of the page, as its own title says it. It is cut with an ellipsis past 224 px. */
  readonly label: string;
  /** The address of the page. */
  readonly href: string;
}

/** One step of the row: a page, or a menu of the pages left out. */
interface Step {
  /** The pages of the step: one for a link, and those of its menu for a `menu`. */
  readonly items: readonly BreadcrumbItem[];
  readonly key: string;
  /** Whether the step starts the row, where it shows. */
  readonly lead: boolean;
  readonly menu: boolean;
  readonly place: BreadcrumbPlace;
}

/** The most pages above that show in a wide row, before those in the middle go to a menu. */
const MOST = 3;

/** A link to `item`. */
function linkTo(
  item: BreadcrumbItem,
  place: BreadcrumbPlace,
  lead: boolean,
): Step {
  return {
    items: [item],
    key: `${place} ${item.href}`,
    lead,
    menu: false,
    place,
  };
}

/** A menu of `items`. */
function menuOf(
  items: readonly BreadcrumbItem[],
  place: BreadcrumbPlace,
): Step {
  return { items, key: place, lead: place === "narrow", menu: true, place };
}

/**
 * The steps to the pages above, from the top down. Where there is room:
 * all of them, or the first, a menu and the last where they are more than
 * three. Where there is none: a menu of all but the last, and the last.
 * Both are in the row, and its classes show one of the two.
 */
function stepsOf(items: readonly BreadcrumbItem[]): readonly Step[] {
  const last = Math.max(items.length - 1, 0);
  const above = items.slice(0, last);
  const shown = items.length > MOST ? above.slice(0, 1) : above;
  const hidden = above.slice(shown.length);
  return [
    ...(above.length > 0 ? [menuOf(above, "narrow")] : []),
    ...shown.map((item: BreadcrumbItem, index: number) =>
      linkTo(item, "wide", index === 0),
    ),
    ...(hidden.length > 0 ? [menuOf(hidden, "wide")] : []),
    ...items
      .slice(last)
      .map((item: BreadcrumbItem) => linkTo(item, "parent", last === 0)),
  ];
}

export { stepsOf };
export type { BreadcrumbItem, Step };
