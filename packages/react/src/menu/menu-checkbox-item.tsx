"use client";

import type { ReactNode, Ref } from "react";
import { use, useId } from "react";
import { Menu as ArkMenu } from "@ark-ui/react/menu";
import { menuRecipe } from "@lynstack/gom-core/menu";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { MenuCheck } from "./menu-check.tsx";
import { MenuChosen } from "./menu-chosen.ts";
import { MenuShortcut } from "./menu-shortcut.tsx";
import { PartRoot } from "#src/shared/part-root.tsx";
import { TYPED_AGAINST } from "./typed-against.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a MenuCheckboxItem: its label, whether it is checked, and the callback for a change. */
interface MenuCheckboxItemProps extends DataAttributes {
  /** The label of the item, optionally with your own icon before the text. */
  readonly children: ReactNode;
  /** Whether it is checked. The item is controlled: it shows this value. */
  readonly checked: boolean;
  /**
   * Called with the new state when the user toggles the item, with a
   * click, Enter or Space, so that your app updates `checked`. The menu
   * stays open, for the next one.
   */
  readonly onCheckedChange: (checked: boolean) => void;
  /**
   * The keys that do the same without the menu, each as it is printed on
   * the keyboard: `["⌘", "G"]`. They are shown at the end of the item,
   * except on a touch screen, and a screen reader does not read them.
   * Your app listens for them.
   */
  readonly shortcut?: readonly string[] | undefined;
  /**
   * Disables the item. It cannot be clicked, and the arrow keys skip it.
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

/**
 * An item of a Menu that is checked or not on its own, with a check mark
 * at its end. It leaves the menu open, so that the user can toggle
 * several in one go.
 */
function MenuCheckboxItem(props: MenuCheckboxItemProps): ReactNode {
  const { checked, onCheckedChange } = props;
  const value = useId();
  const chosen = use(MenuChosen);
  const classNames = menuRecipe({ classNames: { item: props.className } });
  return (
    <ArkMenu.CheckboxItem
      asChild
      checked={checked}
      className={classNames.item}
      closeOnSelect={false}
      disabled={props.disabled}
      onCheckedChange={(next: boolean) => {
        // Ark UI has just told the menu of a choice, which this is not.
        chosen(false);
        onCheckedChange(next);
      }}
      ref={props.ref}
      value={value}
    >
      <PartRoot app={dataAttributesOf(props)} without={TYPED_AGAINST}>
        {props.children}
        <MenuShortcut className={classNames.shortcut} keys={props.shortcut} />
        <MenuCheck checked={checked} className={classNames.itemIndicator} />
      </PartRoot>
    </ArkMenu.CheckboxItem>
  );
}

export { MenuCheckboxItem };
export type { MenuCheckboxItemProps };
