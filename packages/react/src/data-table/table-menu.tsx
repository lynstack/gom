"use client";

import type { MenuTarget, TableMenuState } from "./use-table-menu.ts";
import { Menu as ArkMenu } from "@ark-ui/react/menu";
import { MenuList } from "#src/menu/menu-list.tsx";
import type { ReactNode } from "react";
import { followLink } from "#src/menu/follow-link.ts";
import { groupId } from "#src/menu/menu-ids.ts";

/** What a TableMenu takes: what opened it, and what it then holds. */
interface TableMenuProps {
  /** The items for what opened the menu. */
  readonly children: (target: MenuTarget) => ReactNode;
  /** Takes the focus when the button that opened the menu has left the page. */
  readonly fallback: (target: MenuTarget | undefined) => HTMLElement | null;
  readonly menu: TableMenuState;
}

/** The distance of the list from its button, in px. */
const GAP = 4;

/** What an event outside the menu tells: where it was, and a way to keep the menu open. */
interface Outside {
  readonly preventDefault: () => void;
  readonly target: unknown;
}

/** The buttons that open the menu of a table. */
const BUTTONS = "[data-part=row-trigger], [data-part=column-trigger]";

/**
 * Keeps the menu open at a press on another button of a table, which
 * brings it there itself: closed by the press, it would close again
 * after it.
 */
function keepForButtons({ preventDefault, target }: Outside): void {
  const on = target instanceof Element && target.closest(BUTTONS) !== null;
  if (on) {
    preventDefault();
  }
}

/** The one menu of a table, which stands at the button that opened it. */
function TableMenu(props: TableMenuProps): ReactNode {
  const { children, fallback, menu } = props;
  const { target } = menu;
  const button = target?.button ?? "";
  return (
    <ArkMenu.Root
      finalFocusEl={() =>
        document.querySelector<HTMLElement>(`[id="${button}"]`) ??
        fallback(target)
      }
      // Another button is another menu, placed and given the focus anew.
      ids={{ group: groupId, trigger: button }}
      key={button}
      lazyMount
      navigate={followLink}
      onInteractOutside={(event: Outside) => {
        keepForButtons(event);
      }}
      onOpenChange={(details: { readonly open: boolean }) => {
        if (!details.open) {
          menu.close();
        }
      }}
      open={menu.open}
      positioning={{ gutter: GAP, placement: "bottom-end" }}
      unmountOnExit
    >
      <MenuList>{target === undefined ? undefined : children(target)}</MenuList>
    </ArkMenu.Root>
  );
}

export { TableMenu };
