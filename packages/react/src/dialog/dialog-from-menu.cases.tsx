"use client";

import { Dialog, DialogFooter } from "@lynstack/gom-react/dialog";
import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

function duplicate(): void {
  // A case does nothing with a choice.
}

/** The one answer, which closes the dialog. */
function answer(close: () => void): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close}>Giữ lại</Button>
    </DialogFooter>
  );
}

/** A dialog that an item of a menu opens: when it closes, the focus is back on the button of the menu. */
function DialogFromMenu(): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Menu trigger={<Button variant="outline">Tùy chọn</Button>}>
        <MenuItem
          onSelect={() => {
            setOpen(true);
          }}
        >
          Xóa giọng đọc
        </MenuItem>
        <MenuItem onSelect={duplicate}>Nhân bản</MenuItem>
      </Menu>
      <Dialog
        closeLabel="Đóng"
        onOpenChange={setOpen}
        open={open}
        title="Xóa giọng đọc này?"
      >
        {answer(() => {
          setOpen(false);
        })}
      </Dialog>
    </>
  );
}

export { DialogFromMenu };
