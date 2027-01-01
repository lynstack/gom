"use client";

import type { ReactNode, Ref } from "react";
import { Menu as ArkMenu } from "@ark-ui/react/menu";
import { menuRecipe } from "@lynstack/gom-core/menu";
import { use } from "react";

import { ArrowIcon } from "#src/shared/arrow-icon.tsx";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { MenuChosen } from "./menu-chosen.ts";
import { MenuList } from "./menu-list.tsx";
import { PartRoot } from "#src/shared/part-root.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { followLink } from "./follow-link.ts";
import { groupId } from "./menu-ids.ts";

/** The props of a MenuSub: the label of the item that opens the submenu, and its items. */
interface MenuSubProps extends DataAttributes {
  /** The label of the item that opens the submenu. */
  readonly label: ReactNode;
  /** The items of the submenu: the same components a Menu takes. */
  readonly children: ReactNode;
  /**
   * The `id` of the item that opens the submenu. When omitted, the item
   * generates one. The submenu's accessible name is that item either
   * way.
   */
  readonly id?: string | undefined;
  /**
   * A ref to the item that opens the submenu, a `<div>`. It is `null`
   * while the menu is closed.
   */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * Where a menu of more stands from the item that opens it, in px: 4 px
 * beside the list, over the room and the edge of that list, and up by
 * its own, so that its first item is level with that item. Where the
 * screen has no room at either side, as on a phone, it lies over the list.
 */
const BESIDE = { offset: { crossAxis: -5, mainAxis: 9 }, overlap: true };

/**
 * The item that opens the menu of more, with its arrow, drawn as an
 * element of ours, which takes the app's data attributes under Ark UI's
 * own.
 */
function itemOf(props: MenuSubProps): ReactNode {
  const classNames = menuRecipe();
  return (
    <ArkMenu.TriggerItem asChild className={classNames.item} ref={props.ref}>
      <PartRoot app={dataAttributesOf(props)}>
        {props.label}
        <ArrowIcon className={classNames.indicator} />
      </PartRoot>
    </ArkMenu.TriggerItem>
  );
}

/**
 * An item of a Menu that opens a submenu next to it: on hover, on a
 * click, and with the right arrow key. The left arrow key closes the
 * submenu only, and a selection in it closes the whole menu.
 */
function MenuSub(props: MenuSubProps): ReactNode {
  const chosen = use(MenuChosen);
  return (
    <ArkMenu.Root
      ids={{ group: groupId, trigger: props.id }}
      lazyMount
      navigate={followLink}
      onSelect={() => {
        chosen(true);
      }}
      positioning={BESIDE}
      unmountOnExit
    >
      {itemOf(props)}
      <MenuList>{props.children}</MenuList>
    </ArkMenu.Root>
  );
}

export { MenuSub };
export type { MenuSubProps };
