"use client";

import type { MouseEvent, ReactElement, ReactNode, Ref } from "react";
import { sidebarRecipe } from "@lynstack/gom-core/sidebar";
import { use } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { NOT_DESCRIBED } from "./row-tooltip.tsx";
import { OfSidebar } from "./sidebar-context.ts";
import { RowFrame } from "./row-frame.tsx";
import { RowInside } from "./row-inside.tsx";

/** The props of a SidebarButton: its name, its icon, its number, and what a press does. */
interface SidebarButtonProps extends DataAttributes {
  /** The name of the button. It is cut with an ellipsis where it does not fit. */
  readonly children: string;
  /** The icon, 20 px whatever its own size, or an Avatar of size `md`. Collapsed, the sidebar shows it alone. */
  readonly icon: Readonly<ReactElement>;
  /**
   * How many things wait there, at the end of the row. Collapsed, a dot
   * stands for it, and the tooltip holds it. It is part of the accessible
   * name.
   */
  readonly count?: ReactNode | undefined;
  /**
   * Called on a click. A `Menu` or a `Popover` whose trigger it is opens by
   * itself. On a phone it leaves the sheet open: if it leads elsewhere, set
   * `open` to `false`.
   */
  readonly onClick?:
    ((event: MouseEvent<HTMLButtonElement>) => void) | undefined;
  /** Classes for layout only, on the button. */
  readonly className?: string | undefined;
  /** The `id` of the button. Leave it out for a trigger, which takes its own. */
  readonly id?: string | undefined;
  /** A ref to the `<button>`. */
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}

/**
 * A row of a Sidebar that does something in place of leading to a page:
 * it opens the search, or is the `trigger` of a Menu, as the account of
 * the user is.
 */
function SidebarButton(props: SidebarButtonProps): ReactNode {
  // What is left is the app's data attributes, and what a menu gives the
  // button that opens it.
  const { children, className, count, icon, ...rest } = props;
  const { collapsed } = use(OfSidebar);
  const classNames = sidebarRecipe({
    classNames: { item: className },
    collapsed,
  });
  return (
    <RowFrame count={count} id={props.id} name={children}>
      <button
        {...rest}
        {...NOT_DESCRIBED}
        className={classNames.item}
        data-part="item"
        type="button"
      >
        <RowInside classNames={classNames} count={count} icon={icon}>
          {children}
        </RowInside>
      </button>
    </RowFrame>
  );
}

export { SidebarButton };
export type { SidebarButtonProps };
