"use client";

import { Sheet, SheetBody, SheetFooter } from "@lynstack/gom-react/sheet";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

function keep(): void {
  // Your app ignores the request to close: the sheet stays open.
}

/** The one action, which closes the sheet. */
function done(close: () => void): ReactNode {
  return (
    <SheetFooter>
      <Button onClick={close} variant="primary">
        Xong
      </Button>
    </SheetFooter>
  );
}

/** A sheet that your app keeps open until the user clicks its action: dragged down, it slides back up. */
function SheetKeptOpen(): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Ghi âm giọng đọc
      </Button>
      <Sheet
        closeLabel="Đóng"
        onOpenChange={keep}
        open={open}
        title="Đang ghi âm"
      >
        <SheetBody>Bản ghi sẽ mất nếu bạn đóng lúc này.</SheetBody>
        {done(() => {
          setOpen(false);
        })}
      </Sheet>
    </>
  );
}

export { SheetKeptOpen };
