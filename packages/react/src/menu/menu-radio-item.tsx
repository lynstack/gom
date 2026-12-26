"use client";

import type { ReactNode, Ref } from "react";
import { Menu as ArkMenu } from "@ark-ui/react/menu";
import { menuRecipe } from "@lynstack/gom-core/menu";
import { use } from "react";

import { CheckIcon } from "#src/shared/check-icon.tsx";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { PartRoot } from "#src/shared/part-root.tsx";
import { RadioScope } from "./menu-ids.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a MenuRadioItem: its value and its label. */
interface MenuRadioItemProps extends DataAttributes {
  /** The `value` of its group while this option is selected. */
  readonly value: string;
  /** The label of the option, optionally with your own icon before the text. */
  readonly children: ReactNode;
  /**
   * Disables the option. It cannot be clicked, and the arrow keys skip
   * it.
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
 * The words that Ark UI matches a typed letter against, which it writes
 * on a choice as its value: without them it reads the label, as it does
 * of every other item.
 */
const TYPED_AGAINST = "data-valuetext";

/** The check at the end of a choice, which Ark UI shows on the one that holds. */
function checkOf(className: string): ReactNode {
  return (
    <ArkMenu.ItemIndicator className={className}>
      <CheckIcon />
    </ArkMenu.ItemIndicator>
  );
}

/** One option of a MenuRadioGroup. The selected one has a check mark at its end. */
function MenuRadioItem(props: MenuRadioItemProps): ReactNode {
  const classNames = menuRecipe({ classNames: { item: props.className } });
  return (
    <ArkMenu.RadioItem
      asChild
      className={classNames.item}
      disabled={props.disabled}
      ref={props.ref}
      value={`${use(RadioScope)}${props.value}`}
    >
      <PartRoot app={dataAttributesOf(props)} without={TYPED_AGAINST}>
        {props.children}
        {checkOf(classNames.itemIndicator)}
      </PartRoot>
    </ArkMenu.RadioItem>
  );
}

export { MenuRadioItem };
export type { MenuRadioItemProps };
