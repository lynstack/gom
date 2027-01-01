"use client";

import { Popover as ArkPopover } from "@ark-ui/react/popover";
import type { ReactNode } from "react";
import { popoverRecipe } from "@lynstack/gom-core/popover";
import { useState } from "react";

import { focusAfter, useNestedTab } from "./nested.ts";
import { PopoverBox } from "./popover-box.tsx";
import type { PopoverProps } from "./popover-props.ts";
import { PopoverTrigger } from "./popover-trigger.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useTriggerTaken } from "#src/shared/trigger-taken.ts";

/**
 * The distance of the box from its trigger: 10 px, which is this gap
 * and half of the arrow, or the gap alone with no arrow. The box stays
 * at least 8 px from the edge of the viewport, and its arrow at least
 * 14 px from a corner of the box, past the corner's radius.
 */
const PLACE = { arrowPadding: 14, gutter: 6, overflowPadding: 8 } as const;

/** What a PopoverAt takes: what the app gave, and how its button is found. */
interface PopoverAtProps {
  /** The id that the popover sets on its button. */
  readonly button: string;
  readonly given: PopoverProps;
  /** The component that the app wrote, which a warning names. */
  readonly name: string;
  /**
   * Whether what its button opens is open as something else than this
   * popover, which the button then says: the sheet of a panel.
   *
   * @default false
   */
  readonly openElsewhere?: boolean | undefined;
}

/** A popover whose button has the id that its caller knows, for a component that does more with that button. */
function PopoverAt(props: PopoverAtProps): ReactNode {
  const { button, given } = props;
  const { align = "start", onEscapeKeyDown, onOpenChange } = given;
  const [own, setOwn] = useState(false);
  const classNames = popoverRecipe({
    classNames: { content: given.className },
    padding: given.padding,
    size: given.size,
  });
  useTriggerTaken(button, props.name);
  useNestedTab(button);

  return (
    <ArkPopover.Root
      finalFocusEl={() => focusAfter(button)}
      ids={{ content: given.id, trigger: button }}
      initialFocusEl={given.initialFocus}
      lazyMount
      onEscapeKeyDown={onEscapeKeyDown}
      onOpenChange={(details: { readonly open: boolean }) => {
        setOwn(details.open);
        onOpenChange?.(details.open);
      }}
      open={given.open ?? own}
      positioning={{
        ...PLACE,
        placement: `${given.side ?? "bottom"}-${align}`,
      }}
      unmountOnExit
    >
      <PopoverTrigger openElsewhere={props.openElsewhere}>
        {given.trigger}
      </PopoverTrigger>
      <PopoverBox
        app={dataAttributesOf(given)}
        arrow={given.arrow ?? true}
        boxRef={given.ref}
        button={button}
        classNames={classNames}
        description={given.description}
        label={given.label}
        title={given.title}
      >
        {given.children}
      </PopoverBox>
    </ArkPopover.Root>
  );
}

export { PopoverAt };
