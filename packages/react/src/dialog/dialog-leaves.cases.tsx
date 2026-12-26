"use client";

import { Dialog, DialogFooter } from "@lynstack/gom-react/dialog";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** The dialog of a part of the page, open from the start, whose one action takes that part out of the page. */
function leaving(leave: () => void): ReactNode {
  return (
    <Dialog
      closeLabel="Đóng"
      onOpenChange={leave}
      open
      title="Phiên đã hết hạn"
    >
      <DialogFooter>
        <Button onClick={leave}>Rời trang</Button>
      </DialogFooter>
    </Dialog>
  );
}

/** A dialog that leaves the page while it is open, with the part of the page that drew it: the page scrolls again, and a screen reader meets it again. */
function DialogLeaves(): ReactNode {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setShown(true);
        }}
      >
        Mở phiên
      </Button>
      {shown &&
        leaving(() => {
          setShown(false);
        })}
    </>
  );
}

export { DialogLeaves };
