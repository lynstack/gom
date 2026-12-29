"use client";

import { Dialog, DialogBody } from "@lynstack/gom-react/dialog";
import { Button } from "@lynstack/gom-react/button";
import { MenuContext } from "./menu-context.cases.tsx";
import type { ReactNode } from "react";
import { useState } from "react";

/** The text and the place of MenuContext in a Dialog, whose focus the menu must be let into. */
function MenuContextInDialog(): ReactNode {
  const [open, setOpen] = useState(false);
  const table = <MenuContext />;
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Sửa bảng
      </Button>
      <Dialog
        closeLabel="Đóng"
        onOpenChange={setOpen}
        open={open}
        title="Sửa bảng"
      >
        <DialogBody>{table}</DialogBody>
      </Dialog>
    </>
  );
}

export { MenuContextInDialog };
