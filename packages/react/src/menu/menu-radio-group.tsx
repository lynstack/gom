"use client";

import type { ReactNode, Ref } from "react";
import { Menu as ArkMenu } from "@ark-ui/react/menu";
import { menuRecipe } from "@lynstack/gom-core/menu";
import { useId } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { PartRoot } from "#src/shared/part-root.tsx";
import { RadioScope } from "./menu-ids.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a MenuRadioGroup: the selected value, and its options. */
interface MenuRadioGroupProps extends DataAttributes {
  /** The `value` of the selected option. The group is controlled. */
  readonly value: string;
  /**
   * Called with the `value` of the option the user selects. Set `value`
   * from it. The menu then closes.
   */
  readonly onValueChange: (value: string) => void;
  /** The label of the group, rendered above its options. It is the group's accessible name. When omitted, the group has no label and no accessible name. */
  readonly label?: ReactNode | undefined;
  /** The `MenuRadioItem`s of the group. */
  readonly children: ReactNode;
  /**
   * The `id` of the group. When omitted, the group generates one. Its
   * label names it either way.
   */
  readonly id?: string | undefined;
  /** A ref to the group, a `<div>`. It is `null` while the menu is closed. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * The heading of the group. Ark UI names the group by this part, so it is
 * in the page also where there is no heading to draw.
 */
function headingOf(label: ReactNode): ReactNode {
  const headed = Boolean(label);
  return (
    <ArkMenu.ItemGroupLabel
      className={menuRecipe().itemGroupLabel}
      hidden={!headed}
    >
      {label}
    </ArkMenu.ItemGroupLabel>
  );
}

/**
 * Options of a Menu, one of which is selected. Two groups of one menu
 * may each contain an option with the same `value`: Ark UI receives each
 * value with the group's own prefix, which is removed from the value
 * that `onValueChange` receives.
 */
function MenuRadioGroup(props: MenuRadioGroupProps): ReactNode {
  const { onValueChange } = props;
  const own = useId();
  const scope = `${own}:`;
  return (
    <RadioScope value={scope}>
      <ArkMenu.RadioItemGroup
        asChild
        id={props.id ?? own}
        onValueChange={(details: { readonly value: string }) => {
          onValueChange(details.value.slice(scope.length));
        }}
        ref={props.ref}
        value={`${scope}${props.value}`}
      >
        <PartRoot app={dataAttributesOf(props)}>
          {headingOf(props.label)}
          {props.children}
        </PartRoot>
      </ArkMenu.RadioItemGroup>
    </RadioScope>
  );
}

export { MenuRadioGroup };
export type { MenuRadioGroupProps };
