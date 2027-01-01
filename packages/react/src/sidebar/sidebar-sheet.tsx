"use client";

import type { ReactNode } from "react";

import { Sheet } from "#src/sheet/sheet.tsx";
import { SheetBody } from "#src/sheet/sheet-body.tsx";

/** What a SidebarSheet takes: the navigation, and the sheet it is in. */
interface SidebarSheetProps {
  readonly children: ReactNode;
  readonly closeLabel: string;
  readonly label: string;
  readonly onOpenChange: (open: boolean) => void;
  readonly open: boolean;
}

/** The sheet that holds the navigation where there is no room for a column. */
function SidebarSheet(props: SidebarSheetProps): ReactNode {
  return (
    <Sheet
      closeLabel={props.closeLabel}
      onOpenChange={props.onOpenChange}
      open={props.open}
      title={props.label}
    >
      <SheetBody>{props.children}</SheetBody>
    </Sheet>
  );
}

export { SidebarSheet };
