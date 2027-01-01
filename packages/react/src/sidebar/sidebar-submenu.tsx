"use client";

import type { ReactElement, ReactNode, Ref } from "react";
import { sidebarRecipe } from "@lynstack/gom-core/sidebar";
import { useId } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { RowPlace } from "./row-place.tsx";
import { SubmenuInPlace } from "./submenu-in-place.tsx";
import { SubmenuPopover } from "./submenu-popover.tsx";
import { SubmenuRow } from "./submenu-row.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useSubmenu } from "./use-submenu.ts";

/**
 * Every prop of a SidebarSubmenu, with its doc. `SidebarSubmenuProps` is
 * this type with the rule of `SidebarSubmenuOpenProps`.
 */
interface SidebarSubmenuBaseProps extends DataAttributes {
  /** The name of the row, and of the popover that it opens once the sidebar is collapsed. */
  readonly label: string;
  /** The icon, 20 px whatever its own size. Collapsed, the sidebar shows it alone. */
  readonly icon: Readonly<ReactElement>;
  /**
   * Whether the pages are open at first, when your app does not control
   * them.
   *
   * @default false
   */
  readonly defaultOpen?: boolean | undefined;
  /**
   * Whether the pages are open, when your app controls them. Pass it
   * together with `onOpenChange`. The popover of a collapsed sidebar is
   * not part of it: it opens and closes itself.
   */
  readonly open?: boolean | undefined;
  /** Called with what `open` should be, when the user opens or closes the pages in place. */
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
  /** The `SidebarLink`s of the pages, with no icon. They hold no other submenu. */
  readonly children: ReactNode;
  /** Classes for layout only, on the row. */
  readonly className?: string | undefined;
  /** The `id` of the row. When omitted, the submenu generates one. */
  readonly id?: string | undefined;
  /** A ref to the row, a `<button>`. */
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}

/** The rule of `open`: it is passed together with `onOpenChange`, or not at all. */
type SidebarSubmenuOpenProps =
  | {
      readonly defaultOpen?: undefined;
      readonly onOpenChange: (open: boolean) => void;
      readonly open: boolean;
    }
  | {
      readonly onOpenChange?: ((open: boolean) => void) | undefined;
      readonly open?: undefined;
    };

/** The props of a SidebarSubmenu: its row, whether it is open, and its pages. */
type SidebarSubmenuProps = SidebarSubmenuBaseProps & SidebarSubmenuOpenProps;

/** The ids of the row, the app's own where it gave one, and of what the row opens. */
function useIds(given: string | undefined): {
  readonly contentId: string;
  readonly id: string;
  readonly popoverId: string;
} {
  const own = useId();
  return {
    contentId: `${own}-pages`,
    id: given ?? own,
    popoverId: `${own}-popover`,
  };
}

/**
 * A row of a Sidebar that opens the pages under it, in place, or in a
 * popover beside it once the sidebar is collapsed. It is no page itself.
 * While its pages are out of sight and one of them is open, the row has
 * the look of that page.
 */
function SidebarSubmenu(props: SidebarSubmenuProps): ReactNode {
  const { children, label } = props;
  const { contentId, id, popoverId } = useIds(props.id);
  const submenu = useSubmenu(props);
  const classNames = sidebarRecipe({
    classNames: { triggerItem: props.className },
    collapsed: submenu.collapsed,
  });

  return (
    <RowPlace>
      <SubmenuInPlace
        classNames={classNames}
        contentId={contentId}
        open={submenu.open}
        row={
          <SubmenuRow
            app={dataAttributesOf(props)}
            classNames={classNames}
            contentId={contentId}
            icon={props.icon}
            id={id}
            label={label}
            popoverId={popoverId}
            rowRef={props.ref}
            submenu={submenu}
          />
        }
      >
        {children}
      </SubmenuInPlace>
      <SubmenuPopover
        classNames={classNames}
        id={popoverId}
        label={label}
        rowId={id}
        submenu={submenu}
      >
        {children}
      </SubmenuPopover>
    </RowPlace>
  );
}

export { SidebarSubmenu };
export type {
  SidebarSubmenuBaseProps,
  SidebarSubmenuOpenProps,
  SidebarSubmenuProps,
};
