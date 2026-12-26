"use client";

import { Drawer } from "@ark-ui/react/drawer";
import type { ReactNode } from "react";
import type { SheetPart } from "@lynstack/gom-core/sheet";

/** The top edge of a Sheet, which a finger pulls, with the bar that says so. */
function SheetHandle(props: {
  readonly classNames: Readonly<Record<SheetPart, string>>;
}): ReactNode {
  return (
    <Drawer.Grabber className={props.classNames.grabber}>
      <Drawer.GrabberIndicator className={props.classNames.grabberIndicator} />
    </Drawer.Grabber>
  );
}

export { SheetHandle };
