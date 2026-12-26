"use client";

import type { ReactNode, Ref } from "react";
import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import type { DialogPart } from "@lynstack/gom-core/dialog";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { DialogTitleLine } from "./dialog-title-line.tsx";
import { PartRoot } from "#src/shared/part-root.tsx";

/** What a DialogWindow takes: its classes, its words, what the app puts in it, and what the app gave the window. */
interface DialogWindowProps {
  readonly app: DataAttributes;
  readonly children: ReactNode;
  readonly classNames: Readonly<Record<DialogPart, string>>;
  readonly closeLabel: string;
  readonly description: ReactNode;
  readonly title: ReactNode;
  readonly windowRef: Ref<HTMLDivElement> | undefined;
}

/**
 * The window itself: its title line, then what the app puts in it. It is
 * drawn as an element of ours, which takes the app's data attributes
 * under Ark UI's own.
 */
function contentOf(props: DialogWindowProps): ReactNode {
  const { classNames } = props;
  return (
    <ArkDialog.Content
      asChild
      className={classNames.content}
      ref={props.windowRef}
    >
      <PartRoot app={props.app}>
        <DialogTitleLine
          classNames={classNames}
          closeLabel={props.closeLabel}
          description={props.description}
          title={props.title}
        />
        {props.children}
      </PartRoot>
    </ArkDialog.Content>
  );
}

/** The window of a Dialog where the screen places it. */
function DialogWindow(props: DialogWindowProps): ReactNode {
  return (
    <ArkDialog.Positioner className={props.classNames.positioner}>
      {contentOf(props)}
    </ArkDialog.Positioner>
  );
}

export { DialogWindow };
