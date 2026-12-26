"use client";

import { Dialog, DialogFooter } from "@lynstack/gom-react/dialog";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Tooltip } from "@lynstack/gom-react/tooltip";
import { useState } from "react";

/** The confirm button of the dialog, with a tooltip that says what it leads to. */
function answer(close: () => void): ReactNode {
  return (
    <DialogFooter>
      <Tooltip content="Ai có đường dẫn đều đọc được">
        <Button onClick={close} variant="primary">
          Xuất bản
        </Button>
      </Tooltip>
    </DialogFooter>
  );
}

/** A tooltip on a button in a dialog: Escape closes the tooltip first, and the dialog on the next press. */
function TooltipInADialog(): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Mở hộp thoại
      </Button>
      <Dialog
        closeLabel="Đóng"
        onOpenChange={setOpen}
        open={open}
        title="Xuất bản bài viết?"
      >
        {answer(() => {
          setOpen(false);
        })}
      </Dialog>
    </>
  );
}

export { TooltipInADialog };
