"use client";

import { Drawer } from "@ark-ui/react/drawer";
import type { ReactNode } from "react";
import type { SheetPart } from "@lynstack/gom-core/sheet";

import { CloseIcon } from "#src/shared/close-icon.tsx";

/** The title line of a Sheet: its title and its description, and the button that closes it. */
function SheetTitleLine(props: {
  readonly classNames: Readonly<Record<SheetPart, string>>;
  readonly closeLabel: string;
  readonly description: ReactNode;
  readonly title: ReactNode;
}): ReactNode {
  const { classNames, description } = props;
  return (
    <div className={classNames.header} data-part="header">
      <div className={classNames.heading} data-part="heading">
        <Drawer.Title className={classNames.title}>{props.title}</Drawer.Title>
        {Boolean(description) && (
          <Drawer.Description className={classNames.description}>
            {description}
          </Drawer.Description>
        )}
      </div>
      <Drawer.CloseTrigger
        aria-label={props.closeLabel}
        className={classNames.closeTrigger}
      >
        <CloseIcon className={classNames.icon} />
      </Drawer.CloseTrigger>
    </div>
  );
}

export { SheetTitleLine };
