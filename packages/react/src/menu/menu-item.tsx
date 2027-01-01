"use client";

import type { ReactNode, Ref } from "react";
import { Menu as ArkMenu } from "@ark-ui/react/menu";
import type { MenuItemVariant } from "@lynstack/gom-core/menu";
import { menuRecipe } from "@lynstack/gom-core/menu";
import { useId } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { MenuShortcut } from "./menu-shortcut.tsx";
import { PartRoot } from "#src/shared/part-root.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a MenuItem: its label, its action, and its variant. */
interface MenuItemProps extends DataAttributes {
  /** The label of the item, optionally with your own icon before the text. */
  readonly children: ReactNode;
  /** Called when the user selects the item, with a click, Enter or Space. The menu then closes. */
  readonly onSelect: () => void;
  /**
   * The meaning of the item: `destructive` for an action that deletes.
   *
   * @default "neutral"
   */
  readonly variant?: MenuItemVariant | undefined;
  /**
   * The keys that do the same without the menu, each as it is printed on
   * the keyboard: `["⌘", "D"]`. They are shown at the end of the item,
   * except on a touch screen, and a screen reader does not read them.
   * Your app listens for them.
   */
  readonly shortcut?: readonly string[] | undefined;
  /**
   * Disables the item, for an action that is not available yet. It
   * cannot be clicked, and the arrow keys skip it.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only. */
  readonly className?: string | undefined;
  /**
   * A ref to the item, a `<div>`. It is `null` while the menu is closed.
   * An item takes no `id`: Ark UI sets its own, and finds the item by
   * it.
   */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** An action in a Menu. */
function MenuItem(props: MenuItemProps): ReactNode {
  const value = useId();
  const classNames = menuRecipe({
    classNames: { item: props.className },
    variant: props.variant,
  });
  return (
    <ArkMenu.Item
      asChild
      className={classNames.item}
      disabled={props.disabled}
      onSelect={props.onSelect}
      ref={props.ref}
      value={value}
    >
      <PartRoot app={dataAttributesOf(props)}>
        {props.children}
        <MenuShortcut className={classNames.shortcut} keys={props.shortcut} />
      </PartRoot>
    </ArkMenu.Item>
  );
}

export { MenuItem };
export type { MenuItemProps };
