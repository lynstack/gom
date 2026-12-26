"use client";

import type { ReactNode, Ref } from "react";
import { Menu as ArkMenu } from "@ark-ui/react/menu";
import { menuRecipe } from "@lynstack/gom-core/menu";
import { useId } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { PartRoot } from "#src/shared/part-root.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a MenuGroup: its label and its items. */
interface MenuGroupProps extends DataAttributes {
  /** The label of the group, rendered above its items. It is the group's accessible name. */
  readonly label: ReactNode;
  /** The items of the group. */
  readonly children: ReactNode;
  /**
   * The `id` of the group. When omitted, the group generates one. Its
   * label names it either way.
   */
  readonly id?: string | undefined;
  /** A ref to the group, a `<div>`. It is `null` while the menu is closed. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** Items of a Menu under a label. */
function MenuGroup(props: MenuGroupProps): ReactNode {
  const own = useId();
  const classNames = menuRecipe();
  return (
    <ArkMenu.ItemGroup asChild id={props.id ?? own} ref={props.ref}>
      <PartRoot app={dataAttributesOf(props)}>
        <ArkMenu.ItemGroupLabel className={classNames.itemGroupLabel}>
          {props.label}
        </ArkMenu.ItemGroupLabel>
        {props.children}
      </PartRoot>
    </ArkMenu.ItemGroup>
  );
}

export { MenuGroup };
export type { MenuGroupProps };
