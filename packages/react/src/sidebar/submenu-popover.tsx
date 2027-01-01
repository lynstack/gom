"use client";

import { Popover as ArkPopover } from "@ark-ui/react/popover";
import type { ReactNode } from "react";
import { popoverRecipe } from "@lynstack/gom-core/popover";
import { useCallback } from "react";

import { PopoverBox } from "#src/popover/popover-box.tsx";
import { SubmenuPages } from "./submenu-pages.tsx";
import type { SubmenuState } from "./use-submenu.ts";

/** What a SubmenuPopover takes: the row it stands beside, its name, its pages, and its classes. */
interface SubmenuPopoverProps {
  /** The `SidebarLink`s. */
  readonly children: ReactNode;
  readonly classNames: {
    readonly list: string;
    readonly popoverBody: string;
    readonly popoverLabel: string;
  };
  /** The `id` of the box. */
  readonly id: string;
  readonly label: string;
  /** The `id` of the row, which opens and closes the box itself. Ark UI takes it for the button of the box: it places the box beside it, and gives it the focus back. */
  readonly rowId: string;
  readonly submenu: SubmenuState;
}

/** The distance of the box from the row, and from the edge of the screen, in px. */
const PLACE = {
  gutter: 8,
  overflowPadding: 8,
  placement: "right-start",
} as const;

/**
 * The pages of a submenu beside its row, once the sidebar is collapsed.
 * It closes with Escape, with a click elsewhere, and when a page is
 * followed, and focus then returns to the row.
 */
function SubmenuPopover(props: SubmenuPopoverProps): ReactNode {
  const { classNames, label, submenu } = props;
  const { setFloating } = submenu;
  const close = useCallback(() => {
    setFloating(false);
  }, [setFloating]);

  const pages = (
    <SubmenuPages className={classNames.list} onFollowed={close}>
      {props.children}
    </SubmenuPages>
  );

  return (
    <ArkPopover.Root
      ids={{ content: props.id, trigger: props.rowId }}
      lazyMount
      onOpenChange={(details: { readonly open: boolean }) => {
        setFloating(details.open);
      }}
      open={submenu.floating}
      positioning={PLACE}
      unmountOnExit
    >
      <PopoverBox
        app={{}}
        arrow={false}
        boxRef={undefined}
        button={props.rowId}
        classNames={popoverRecipe({ padding: "none", size: "sm" })}
        description={undefined}
        label={label}
        title={undefined}
      >
        <span
          aria-hidden="true"
          className={classNames.popoverLabel}
          data-part="popover-label"
        >
          {label}
        </span>
        <div className={classNames.popoverBody} data-part="popover-body">
          {pages}
        </div>
      </PopoverBox>
    </ArkPopover.Root>
  );
}

export { SubmenuPopover };
