"use client";

import type { MouseEvent, ReactNode, Ref } from "react";
import { Menu as ArkMenu } from "@ark-ui/react/menu";
import { menuRecipe } from "@lynstack/gom-core/menu";
import { useId } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { MenuShortcut } from "./menu-shortcut.tsx";
import { PartRoot } from "#src/shared/part-root.tsx";
import { asksTheBrowser } from "#src/shared/asks-the-browser.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a MenuLinkItem: its label, and the page it leads to. */
interface MenuLinkItemProps extends DataAttributes {
  /** The label of the item, optionally with your own icon before the text. */
  readonly children: ReactNode;
  /** The address of the page. */
  readonly href: string;
  /**
   * Called with `href` in place of loading the page, for the router of
   * your app. A press with Ctrl, Cmd, Shift or Alt stays the browser's.
   */
  readonly onFollow?: ((href: string) => void) | undefined;
  /**
   * The keys that do the same without the menu, each as it is printed on
   * the keyboard: `["G", "H"]`. They are shown at the end of the item,
   * except on a touch screen, and a screen reader does not read them.
   * Your app listens for them.
   */
  readonly shortcut?: readonly string[] | undefined;
  /** Classes for layout only. */
  readonly className?: string | undefined;
  /**
   * A ref to the link, an `<a>`. It is `null` while the menu is closed.
   * An item takes no `id`: Ark UI sets its own, and finds the item by
   * it.
   */
  readonly ref?: Ref<HTMLAnchorElement> | undefined;
}

/** An item of a Menu that leads to a page: a link, which the browser can open in a new tab. The menu then closes. */
function MenuLinkItem(props: MenuLinkItemProps): ReactNode {
  const { href, onFollow } = props;
  const value = useId();
  const classNames = menuRecipe({ classNames: { item: props.className } });
  return (
    <ArkMenu.Item asChild className={classNames.item} value={value}>
      <PartRoot
        app={dataAttributesOf(props)}
        as="a"
        href={href}
        // As the event comes down: that of a key does not bubble (`follow-link.ts`).
        onClickCapture={(event: MouseEvent) => {
          if (onFollow !== undefined && !asksTheBrowser(event)) {
            event.preventDefault();
            onFollow(href);
          }
        }}
        ref={props.ref}
      >
        {props.children}
        <MenuShortcut className={classNames.shortcut} keys={props.shortcut} />
      </PartRoot>
    </ArkMenu.Item>
  );
}

export { MenuLinkItem };
export type { MenuLinkItemProps };
