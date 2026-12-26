"use client";

import type { ReactNode, Ref } from "react";
import { Menu as ArkMenu } from "@ark-ui/react/menu";
import { menuRecipe } from "@lynstack/gom-core/menu";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { PartRoot } from "#src/shared/part-root.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a MenuSeparator: only what your app uses to find it. */
interface MenuSeparatorProps extends DataAttributes {
  /** The `id` of the separator. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the separator, an `<hr>`. It is `null` while the menu is closed. */
  readonly ref?: Ref<HTMLHRElement> | undefined;
}

/** A separator between two sets of items of a Menu. */
function MenuSeparator(props: MenuSeparatorProps): ReactNode {
  return (
    <ArkMenu.Separator
      asChild
      className={menuRecipe().separator}
      id={props.id}
      ref={props.ref}
    >
      <PartRoot app={dataAttributesOf(props)} as="hr" />
    </ArkMenu.Separator>
  );
}

export { MenuSeparator };
export type { MenuSeparatorProps };
