"use client";

import type { ReactNode, Ref } from "react";
import { useCallback, useMemo } from "react";
import { sidebarRecipe } from "@lynstack/gom-core/sidebar";

import { OfSidebar, stays } from "./sidebar-context.ts";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import type { SidebarOfPart } from "./sidebar-context.ts";
import { SidebarSheet } from "./sidebar-sheet.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useNarrow } from "./narrow.ts";

/**
 * Every prop of a Sidebar, with its doc. `SidebarProps` is this type with
 * the rule of `SidebarCollapseProps`.
 */
interface SidebarBaseProps extends DataAttributes {
  /** The accessible name of the navigation, which is not visible beside the page. It is the title of the sheet. */
  readonly label: string;
  /**
   * Whether the sheet is open. Under 768 px there is no room for a
   * column: the sidebar is then a Sheet, which a button of your app
   * opens. On a wider screen it changes nothing.
   */
  readonly open: boolean;
  /**
   * Called with `false` when the user closes the sheet, or follows a link
   * in it. Set `open` from it.
   */
  readonly onOpenChange: (open: boolean) => void;
  /** The accessible name of the button that closes the sheet. */
  readonly closeLabel: string;
  /**
   * Whether the sidebar shows its icons alone, 60 px wide in place of
   * 256 px. Your app keeps it: in a cookie, so that the server renders
   * the right width. The sheet is never collapsed.
   *
   * @default false
   */
  readonly collapsed?: boolean | undefined;
  /**
   * Called with what `collapsed` should be, when the user presses the
   * button under the links. Without it the sidebar has no such button:
   * with `collapsed` alone, your app collapses it by a control of its own.
   */
  readonly onCollapsedChange?: ((collapsed: boolean) => void) | undefined;
  /** The text of the button that collapses the sidebar. */
  readonly collapseLabel?: string | undefined;
  /** The text of the same button once the sidebar is collapsed, shown in its tooltip. */
  readonly expandLabel?: string | undefined;
  /** A `SidebarHeader`, a `SidebarBody` and a `SidebarFooter`, in this order. */
  readonly children: ReactNode;
  /**
   * Classes for layout only, on the column and not in the sheet. It is as
   * tall as the row it stands in: in a page that scrolls, use
   * `sticky top-0 h-dvh`.
   */
  readonly className?: string | undefined;
  /** The `id` of the `<nav>`. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the `<nav>`. It is `null` under 768 px while the sheet is closed. */
  readonly ref?: Ref<HTMLElement> | undefined;
}

/**
 * The rule of `onCollapsedChange`: the button that calls it needs both of
 * its texts.
 */
type SidebarCollapseProps =
  | {
      readonly collapseLabel: string;
      readonly collapsed: boolean;
      readonly expandLabel: string;
      readonly onCollapsedChange: (collapsed: boolean) => void;
    }
  | {
      readonly collapseLabel?: undefined;
      readonly expandLabel?: undefined;
      readonly onCollapsedChange?: undefined;
    };

/** The props of a Sidebar: its name, its sheet, whether it is collapsed, and its parts. */
type SidebarProps = SidebarBaseProps & SidebarCollapseProps;

/** What the sidebar says of itself to its parts: in a sheet, `sheet`, or beside the page. */
function useSaid(props: SidebarProps, sheet: boolean): SidebarOfPart {
  const { collapseLabel, collapsed = false, expandLabel } = props;
  const { onCollapsedChange, onOpenChange } = props;
  const close = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);
  return useMemo(() => {
    if (sheet) {
      return {
        collapse: undefined,
        collapsed: false,
        onFollowed: close,
        sheet,
      };
    }
    const collapse = onCollapsedChange && {
      handlePress: (): void => {
        onCollapsedChange(!collapsed);
      },
      label: (collapsed ? expandLabel : collapseLabel) ?? "",
    };
    return { collapse, collapsed, onFollowed: stays, sheet };
  }, [close, collapseLabel, collapsed, expandLabel, onCollapsedChange, sheet]);
}

/**
 * The main navigation of an app: a column beside the page, which can
 * collapse to its icons, and on a screen under 768 px a Sheet, which a
 * button of your app opens.
 */
function Sidebar(props: SidebarProps): ReactNode {
  const { label } = props;
  const sheet = useNarrow();
  const said = useSaid(props, sheet);
  const classNames = sidebarRecipe({
    classNames: { root: sheet ? undefined : props.className },
    collapsed: said.collapsed,
    sheet,
  });
  const navigation = (
    <nav
      {...dataAttributesOf(props)}
      aria-label={label}
      className={classNames.root}
      data-part="root"
      id={props.id}
      ref={props.ref}
    >
      <OfSidebar value={said}>{props.children}</OfSidebar>
    </nav>
  );
  return sheet ? (
    <SidebarSheet
      closeLabel={props.closeLabel}
      label={label}
      onOpenChange={props.onOpenChange}
      open={props.open}
    >
      {navigation}
    </SidebarSheet>
  ) : (
    navigation
  );
}

export { Sidebar };
export type { SidebarBaseProps, SidebarCollapseProps, SidebarProps };
