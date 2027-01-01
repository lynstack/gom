"use client";

import { Popover as ArkPopover } from "@ark-ui/react/popover";
import type { ReactNode } from "react";

/** What a PopoverTrigger takes: the app's button, and whether something else is open in the popover's place. */
interface PopoverTriggerProps {
  readonly children: ReactNode;
  readonly openElsewhere: boolean | undefined;
}

/** The button of the app, which says whether what it opens is open: this popover, or something else in its place. */
function PopoverTrigger(props: PopoverTriggerProps): ReactNode {
  // What is undefined leaves what Ark UI says of its own popover.
  const open = props.openElsewhere === true || undefined;
  return (
    <ArkPopover.Trigger
      aria-expanded={open}
      asChild
      data-state={open && "open"}
    >
      {props.children}
    </ArkPopover.Trigger>
  );
}

export { PopoverTrigger };
