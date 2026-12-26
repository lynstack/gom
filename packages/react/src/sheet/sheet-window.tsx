"use client";

import type { ReactNode, Ref } from "react";
import { Drawer } from "@ark-ui/react/drawer";
import type { SheetPart } from "@lynstack/gom-core/sheet";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { PartRoot } from "#src/shared/part-root.tsx";
import { SheetHandle } from "./sheet-handle.tsx";
import { SheetTitleLine } from "./sheet-title-line.tsx";

/** What a SheetWindow takes: its classes, its words, what the app puts in it, and what the app gave the sheet. */
interface SheetWindowProps {
  readonly app: DataAttributes;
  readonly children: ReactNode;
  readonly classNames: Readonly<Record<SheetPart, string>>;
  readonly closeLabel: string;
  readonly description: ReactNode;
  readonly title: ReactNode;
  readonly windowRef: Ref<HTMLDivElement> | undefined;
}

/**
 * The sheet itself: its handle and its title line, then what the app puts
 * in it. It is drawn as an element of ours, which takes the app's data
 * attributes under Ark UI's own.
 */
function contentOf(props: SheetWindowProps): ReactNode {
  const { classNames } = props;
  return (
    <Drawer.Content
      asChild
      className={classNames.content}
      ref={props.windowRef}
    >
      <PartRoot app={props.app}>
        <SheetHandle classNames={classNames} />
        <SheetTitleLine
          classNames={classNames}
          closeLabel={props.closeLabel}
          description={props.description}
          title={props.title}
        />
        {props.children}
      </PartRoot>
    </Drawer.Content>
  );
}

/** The sheet of a Sheet where the screen places it. */
function SheetWindow(props: SheetWindowProps): ReactNode {
  return (
    <Drawer.Positioner className={props.classNames.positioner}>
      {contentOf(props)}
    </Drawer.Positioner>
  );
}

export { SheetWindow };
