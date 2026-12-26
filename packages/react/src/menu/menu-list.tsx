"use client";

import type { ReactNode, Ref } from "react";
import { Menu as ArkMenu } from "@ark-ui/react/menu";
import { Portal } from "@ark-ui/react/portal";
import { menuRecipe } from "@lynstack/gom-core/menu";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { PartRoot } from "#src/shared/part-root.tsx";

/** What a MenuList takes: its items, and what the app gave the list. */
interface MenuListProps {
  readonly app?: DataAttributes | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly listRef?: Ref<HTMLDivElement> | undefined;
}

/**
 * The list itself, drawn as an element of ours, which takes the app's
 * data attributes under Ark UI's own.
 */
function contentOf(props: MenuListProps, className: string): ReactNode {
  return (
    <ArkMenu.Content asChild className={className} ref={props.listRef}>
      <PartRoot app={props.app ?? {}}>{props.children}</PartRoot>
    </ArkMenu.Content>
  );
}

/** The list of a menu where the screen places it, at the end of the page, while it is open. */
function MenuList(props: MenuListProps): ReactNode {
  const classNames = menuRecipe({ classNames: { content: props.className } });
  return (
    <Portal>
      <ArkMenu.Positioner className={classNames.positioner}>
        {contentOf(props, classNames.content)}
      </ArkMenu.Positioner>
    </Portal>
  );
}

export { MenuList };
