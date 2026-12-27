"use client";

import { Sheet, SheetBody } from "@lynstack/gom-react/sheet";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { menuIcon } from "@/chrome/icons.tsx";
import { usePathname } from "next/navigation";
import { useState } from "react";

/**
 * The navigation on a narrow screen: a button that opens it in a sheet.
 * It closes when a person goes to another page.
 */
function MobileNav(props: { readonly children: ReactNode }): ReactNode {
  const page = usePathname() ?? "";
  const [openedOn, setOpenedOn] = useState<string>();
  return (
    <div className="lg:hidden">
      <IconButton
        label="Menu"
        onClick={() => {
          setOpenedOn(page);
        }}
        size="sm"
      >
        {menuIcon()}
      </IconButton>
      <Sheet
        closeLabel="Close"
        onOpenChange={(open: boolean) => {
          setOpenedOn(open ? page : undefined);
        }}
        open={openedOn === page}
        title="Gốm"
      >
        <SheetBody>{props.children}</SheetBody>
      </Sheet>
    </div>
  );
}

export { MobileNav };
