import { CheckIcon } from "#src/shared/check-icon.tsx";
import type { ReactNode } from "react";

/**
 * The check of an item that is checked or not, and its place while it is
 * not: the menu stays open when the item is toggled, and keeps its width.
 */
function MenuCheck(props: {
  readonly checked: boolean;
  readonly className: string;
}): ReactNode {
  return (
    <span className={props.className} data-part="item-indicator">
      {props.checked && <CheckIcon />}
    </span>
  );
}

export { MenuCheck };
