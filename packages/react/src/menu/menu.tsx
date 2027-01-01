"use client";

import type { ReactElement, ReactNode, Ref } from "react";
import { useCallback, useId, useRef, useState } from "react";
import { Menu as ArkMenu } from "@ark-ui/react/menu";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { MenuChosen } from "./menu-chosen.ts";
import { MenuList } from "./menu-list.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { followLink } from "./follow-link.ts";
import { groupId } from "./menu-ids.ts";
import { useTriggerTaken } from "#src/shared/trigger-taken.ts";

/** The props of a Menu: its trigger, its alignment, and its items. */
interface MenuProps extends DataAttributes {
  /**
   * The button that opens the menu: a `Button`, or an `IconButton` for a
   * button that shows only an icon. The menu sets `aria-haspopup="menu"`,
   * `aria-expanded` and `aria-controls` on it, and its text, or its
   * `label`, is the menu's accessible name. Do not give it an `id`: the
   * menu sets its own. Pass one element, or a component that spreads the
   * props it receives on its button: the menu warns in development when
   * it cannot find its trigger.
   */
  readonly trigger: Readonly<ReactElement>;
  /**
   * The edge of the trigger that the menu aligns with. In left-to-right
   * text, `start` is the left edge and `end` the right edge.
   *
   * @default "start"
   */
  readonly align?: "end" | "start" | undefined;
  /**
   * Returns the element that receives focus after the user selects an
   * item, such as the text the selection applies to. Focus returns to
   * the trigger when it is omitted, when it returns `null`, and when the
   * menu closes with no selection.
   */
  readonly finalFocus?: (() => HTMLElement | null) | undefined;
  /**
   * Called with `true` when the menu opens and with `false` when it
   * closes, so that your app can load the items or highlight the row
   * the menu belongs to. The menu is uncontrolled: it opens and closes
   * itself, and takes no `open`.
   */
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
  /** The items, groups and separators of the menu. */
  readonly children: ReactNode;
  /**
   * Classes for layout only, on the list: a width (`w-56`) between its
   * minimum of 176 px and its maximum of 320 px.
   */
  readonly className?: string | undefined;
  /**
   * The `id` of the list. When omitted, the menu generates one. The
   * trigger's `aria-controls` points at the list either way.
   */
  readonly id?: string | undefined;
  /**
   * A ref to the list, a `<div>`. It is `null` while the menu is closed.
   */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** The distance of the list from its trigger, in px. */
const GAP = 4;

/** The trigger of a menu, which the menu finds by `id`. */
function buttonOf(id: string): HTMLElement | null {
  return document.querySelector<HTMLElement>(`[id="${id}"]`);
}

/**
 * Whether the button whose id is `id` is busy, and so opens nothing: it is
 * exposed as `aria-disabled`, and ignores a click itself, but not a key.
 */
function isBusy(id: string): boolean {
  return buttonOf(id)?.getAttribute("aria-disabled") === "true";
}

/**
 * A dropdown menu: a short list anchored to the button that opened it,
 * of actions or of options of which one is selected. It opens from its
 * trigger and closes itself, on a selection, with Escape and with a
 * click outside it, and focus then returns to the trigger. A trigger
 * that is `disabled` or in the loading state (`busy`) opens nothing. The
 * page behind stays usable. The list is in the DOM only while the menu
 * is open.
 */
function Menu(props: MenuProps): ReactNode {
  const { align = "start", finalFocus, onOpenChange } = props;
  const button = useId();
  const chose = useRef(false);
  const [open, setOpen] = useState(false);
  const chosen = useCallback((choice: boolean) => {
    chose.current = choice;
  }, []);
  useTriggerTaken(button, "Menu");

  return (
    <MenuChosen value={chosen}>
      <ArkMenu.Root
        finalFocusEl={() =>
          (chose.current ? finalFocus?.() : undefined) ?? buttonOf(button)
        }
        ids={{ content: props.id, group: groupId, trigger: button }}
        lazyMount
        navigate={followLink}
        onOpenChange={(details: { readonly open: boolean }) => {
          if (details.open && isBusy(button)) {
            return;
          }
          if (details.open) {
            chose.current = false;
          }
          setOpen(details.open);
          onOpenChange?.(details.open);
        }}
        onSelect={() => {
          chosen(true);
        }}
        open={open}
        positioning={{ gutter: GAP, placement: `bottom-${align}` }}
        unmountOnExit
      >
        <ArkMenu.Trigger asChild>{props.trigger}</ArkMenu.Trigger>
        <MenuList
          app={dataAttributesOf(props)}
          className={props.className}
          listRef={props.ref}
        >
          {props.children}
        </MenuList>
      </ArkMenu.Root>
    </MenuChosen>
  );
}

export { Menu };
export type { MenuProps };
