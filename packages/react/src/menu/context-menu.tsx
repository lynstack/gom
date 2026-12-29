"use client";

import type { ReactNode, Ref } from "react";
import { useLayoutEffect, useRef, useState } from "react";
import { Menu as ArkMenu } from "@ark-ui/react/menu";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { MenuAnchor } from "./menu-anchor.tsx";
import { MenuList } from "./menu-list.tsx";
import type { Point } from "./menu-anchor.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { groupId } from "./menu-ids.ts";

/** The props of a ContextMenu: where it is open, its name, and its items. */
interface ContextMenuProps extends DataAttributes {
  /**
   * Where the menu is open, in px from the top left corner of the
   * viewport, as `clientX` and `clientY` of a `contextmenu` event give
   * it, or `null` or `undefined` while it is closed. The menu is
   * controlled: it renders what this says, and has no state of its own.
   */
  readonly point: Pick<DOMPointReadOnly, "x" | "y"> | null | undefined;
  /**
   * Called when the user closes the menu, by selecting an item, with
   * Escape or with a click outside it. Take `point` away from it.
   */
  readonly onClose: () => void;
  /** The accessible name of the menu: what its items act on. It is not shown. */
  readonly label: string;
  /**
   * Returns the element that receives focus when the menu closes, such as
   * the text its items apply to. When it is omitted or returns `null`,
   * focus returns to the element that had it when the menu opened. After
   * a click on another focusable element, focus stays there.
   */
  readonly finalFocus?: (() => HTMLElement | null) | undefined;
  /** The items, groups and separators of the menu: the same components a Menu takes. */
  readonly children: ReactNode;
  /**
   * Classes for layout only, on the list: a width (`w-56`) between its
   * minimum of 176 px and its maximum of 320 px.
   */
  readonly className?: string | undefined;
  /** The `id` of the list. When omitted, the menu generates one. */
  readonly id?: string | undefined;
  /**
   * A ref to the list, a `<div>`. It is `null` while the menu is closed.
   */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * Where the list stands: 4 px under its point, so that the pointer that
 * opened it is on no item, with its start edge on it. The list has no
 * arrow to leave room for, which would move it aside.
 */
const PLACE = {
  arrowPadding: 0,
  gutter: 4,
  placement: "bottom-start",
} as const;

/** The last point that the menu was open at, which it stays at while it fades out. */
function useLastPoint(point: Point | undefined): Point | undefined {
  const [last, setLast] = useState(point);
  if (point !== undefined && (point.x !== last?.x || point.y !== last.y)) {
    setLast(point);
  }
  return point ?? last;
}

/** What has the focus, unless it is a menu, which is leaving when another opens. */
function focusedOutside(): HTMLElement | undefined {
  const { activeElement } = document;
  return activeElement instanceof HTMLElement &&
    !activeElement.closest('[data-scope="menu"][data-part="content"]')
    ? activeElement
    : undefined;
}

/**
 * What has the focus, which keeps it when a right click has closed the
 * menu and opened it elsewhere: Ark UI gives the focus back a moment
 * after the close, and the menu would close again for losing it.
 */
function withFocus(): HTMLElement | null {
  return document.querySelector<HTMLElement>(":focus");
}

/**
 * A menu that opens at a point of the viewport and has no button of its
 * own: for a right click, a long press or the menu key on what its items
 * act on. Your app hears the `contextmenu` event and sets `point`. Such a
 * menu is hidden until the user tries, so offer the same items from a
 * button too, in a Menu. The page behind stays usable. The list is in the
 * DOM only while the menu is open.
 */
function ContextMenu(props: ContextMenuProps): ReactNode {
  const { finalFocus, onClose } = props;
  const point = props.point ?? undefined;
  const open = point !== undefined;
  const anchor = useRef<HTMLSpanElement>(null);
  const place = useLastPoint(point);
  /** What had the focus when the menu opened. */
  const before = useRef<HTMLElement>(null);

  // Before Ark UI moves the focus into the list, a frame later.
  useLayoutEffect(() => {
    if (open) {
      before.current = focusedOutside() ?? before.current;
    }
  }, [open]);

  return (
    <ArkMenu.Root
      aria-label={props.label}
      finalFocusEl={() =>
        open ? withFocus() : (finalFocus?.() ?? before.current)
      }
      ids={{ content: props.id, group: groupId }}
      // A menu of its own at each point: Ark UI places one where it opened.
      key={place && `${place.x} ${place.y}`}
      lazyMount
      onOpenChange={(details: { readonly open: boolean }) => {
        if (!details.open) {
          onClose();
        }
      }}
      open={open}
      positioning={{
        ...PLACE,
        getAnchorElement: () => anchor.current,
      }}
      unmountOnExit
    >
      {place !== undefined && <MenuAnchor point={place} ref={anchor} />}
      <MenuList
        app={dataAttributesOf(props)}
        className={props.className}
        listRef={props.ref}
      >
        {props.children}
      </MenuList>
    </ArkMenu.Root>
  );
}

export { ContextMenu };
export type { ContextMenuProps };
