"use client";

import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import type { DialogPart } from "@lynstack/gom-core/dialog";
import type { ReactNode } from "react";

import { CloseIcon } from "#src/shared/close-icon.tsx";

/** The title line of a Dialog: its title and its description, and the button that closes it. */
function DialogTitleLine(props: {
  readonly classNames: Readonly<Record<DialogPart, string>>;
  readonly closeLabel: string;
  readonly description: ReactNode;
  readonly title: ReactNode;
}): ReactNode {
  const { classNames, description } = props;
  return (
    <div className={classNames.header} data-part="header">
      <div className={classNames.heading} data-part="heading">
        <ArkDialog.Title className={classNames.title}>
          {props.title}
        </ArkDialog.Title>
        {Boolean(description) && (
          <ArkDialog.Description className={classNames.description}>
            {description}
          </ArkDialog.Description>
        )}
      </div>
      <ArkDialog.CloseTrigger
        aria-label={props.closeLabel}
        className={classNames.closeTrigger}
      >
        <CloseIcon className={classNames.icon} />
      </ArkDialog.CloseTrigger>
    </div>
  );
}

export { DialogTitleLine };
