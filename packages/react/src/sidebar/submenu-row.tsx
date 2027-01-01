"use client";

import type { ReactElement, ReactNode, Ref } from "react";

import { NOT_DESCRIBED, RowTooltip } from "./row-tooltip.tsx";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { DownIcon } from "#src/shared/down-icon.tsx";
import type { RowClasses } from "./row-inside.tsx";
import { RowInside } from "./row-inside.tsx";
import type { SubmenuState } from "./use-submenu.ts";

/** What a SubmenuRow takes: what it says, and the ids of itself and of what it opens. */
interface SubmenuRowProps {
  readonly app: DataAttributes;
  readonly classNames: RowClasses & {
    readonly itemIndicator: string;
    readonly triggerItem: string;
  };
  /** The `id` of the pages under the row. */
  readonly contentId: string;
  readonly icon: Readonly<ReactElement>;
  readonly id: string;
  readonly label: string;
  /** The `id` of the box beside the row. */
  readonly popoverId: string;
  readonly rowRef: Ref<HTMLButtonElement> | undefined;
  readonly submenu: SubmenuState;
}

/** What the row says that it opens: the pages under it, or the box beside it, which is in the page only while it is open. */
function opensOf(props: SubmenuRowProps): {
  readonly "aria-controls": string | undefined;
  readonly "aria-expanded": boolean;
  readonly "aria-haspopup": "dialog" | undefined;
} {
  const { collapsed, floating, open } = props.submenu;
  return collapsed
    ? {
        "aria-controls": floating ? props.popoverId : undefined,
        "aria-expanded": floating,
        "aria-haspopup": "dialog",
      }
    : {
        "aria-controls": props.contentId,
        "aria-expanded": open,
        "aria-haspopup": undefined,
      };
}

/** The row of a submenu: a button, whose arrow turns while the pages are under it. */
function SubmenuRow(props: SubmenuRowProps): ReactNode {
  const { classNames, id, label, submenu } = props;
  const { floating, open } = submenu;
  const arrow = (
    <DownIcon
      className={classNames.itemIndicator}
      data-part="item-indicator"
      data-state={open ? "open" : "closed"}
    />
  );
  return (
    <RowTooltip disabled={floating} id={id} name={label}>
      <button
        {...props.app}
        {...opensOf(props)}
        {...NOT_DESCRIBED}
        className={classNames.triggerItem}
        data-floating={floating ? "" : undefined}
        data-folded={open ? undefined : ""}
        data-part="trigger-item"
        id={id}
        onClick={submenu.handlePress}
        ref={props.rowRef}
        type="button"
      >
        <RowInside classNames={classNames} icon={props.icon} indicator={arrow}>
          {label}
        </RowInside>
      </button>
    </RowTooltip>
  );
}

export { SubmenuRow };
