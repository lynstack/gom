"use client";

import type { ReactNode } from "react";

import { DownIcon } from "#src/shared/down-icon.tsx";
import { TooltipBox } from "#src/shared/tooltip-box.tsx";

/** The classes of the button and of its arrow, as the split button's recipe gives them. */
interface MoreButtonClasses {
  readonly indicator: string;
  readonly trigger: string;
}

/**
 * What a MoreButton takes. The menu or the popover that it opens writes
 * more on it, as on any trigger: all of that goes on its element.
 */
interface MoreButtonProps {
  readonly "aria-describedby"?: string | undefined;
  readonly classNames: MoreButtonClasses;
  readonly disabled?: boolean | undefined;
  readonly id?: string | undefined;
  readonly label: string;
}

/**
 * The second button of a SplitButton: an arrow, whose name shows in a
 * tooltip as an IconButton's does. A menu or a popover takes it as its
 * trigger, and writes its own props on it.
 */
function MoreButton(props: MoreButtonProps): ReactNode {
  const {
    "aria-describedby": describedBy = "",
    classNames,
    id,
    label,
    ...rest
  } = props;
  return (
    <TooltipBox content={label} named trigger={id}>
      {/* The tooltip's words are the button's name: they do not describe
          it as well. */}
      <button
        data-part="trigger"
        {...rest}
        aria-describedby={describedBy}
        aria-label={label}
        className={classNames.trigger}
        id={id}
        type="button"
      >
        <DownIcon className={classNames.indicator} data-part="indicator" />
      </button>
    </TooltipBox>
  );
}

export { MoreButton };
