import type { BreadcrumbItem, Step } from "./breadcrumb-path.ts";
import type { ReactNode, Ref } from "react";
import { BreadcrumbSeparator } from "./breadcrumb-separator.tsx";
import { BreadcrumbStep } from "./breadcrumb-step.tsx";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { breadcrumbRecipe } from "@lynstack/gom-core/breadcrumb";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { stepsOf } from "./breadcrumb-path.ts";

/** The props of a Breadcrumb: the pages above, the current one, and its words. */
interface BreadcrumbProps extends DataAttributes {
  /**
   * The accessible name of the navigation, which is not visible:
   * "Breadcrumb", or what your language calls it.
   */
  readonly label: string;
  /**
   * The pages above the current one, from the top down. Each is a link.
   * Where they do not fit, those in the middle are in a menu.
   */
  readonly items: readonly BreadcrumbItem[];
  /**
   * The name of the current page, at the end of the row. It is text, not
   * a link, and is exposed as `aria-current="page"`. Leave it out where
   * the title of the page stands right under the row.
   */
  readonly currentLabel?: string | undefined;
  /** The accessible name of the button that shows the pages left out: "More pages". It is also its tooltip. */
  readonly moreLabel: string;
  /**
   * Called with the `href` of a link in place of loading the page, for
   * the router of your app. A press with Ctrl, Cmd, Shift or Alt stays
   * the browser's.
   */
  readonly onFollow?: ((href: string) => void) | undefined;
  /** Classes for layout only, on the root element: margin, grid placement. */
  readonly className?: string | undefined;
  /** The `id` of the root element, the `<nav>`. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the root element, the `<nav>`. */
  readonly ref?: Ref<HTMLElement> | undefined;
}

/** The current page, at the end of the row, which it starts where there is no page above. */
function currentOf(label: string, lead: boolean): ReactNode {
  const classNames = breadcrumbRecipe({ lead, place: "current" });
  return (
    <li className={classNames.item} data-part="item">
      {!lead && <BreadcrumbSeparator className={classNames.separator} />}
      <span
        aria-current="page"
        className={classNames.current}
        data-part="current"
      >
        {label}
      </span>
    </li>
  );
}

/**
 * The path to the current page: a link to each page above it, in one row
 * at any width. With four pages above or more, those between the first
 * and the last are in a menu, and in a container narrower than 480 px,
 * all but the last are.
 */
function Breadcrumb(props: BreadcrumbProps): ReactNode {
  const { currentLabel, items, moreLabel, onFollow } = props;
  const classNames = breadcrumbRecipe({
    classNames: { root: props.className },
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
      <ol className={classNames.list} data-part="list">
        {stepsOf(items).map((step: Step) => (
          <BreadcrumbStep
            key={step.key}
            moreLabel={moreLabel}
            onFollow={onFollow}
            step={step}
          />
        ))}
        {currentLabel !== undefined &&
          currentOf(currentLabel, items.length === 0)}
      </ol>
    </nav>
  );
}

export { Breadcrumb };
export type { BreadcrumbProps };
export type { BreadcrumbItem } from "./breadcrumb-path.ts";
