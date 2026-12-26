"use client";

import { Dialog, DialogBody } from "@lynstack/gom-react/dialog";
import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import { IconButton } from "@lynstack/gom-react/icon-button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";
import { useState } from "react";

function nothing(): void {
  // A case does nothing with a choice.
}

/** Two sheets of paper, the sign of what copies. */
function copyIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 20 20"
    >
      <rect height="10" rx="1.5" width="10" x="7" y="7" />
      <path d="M4.5 13V4.5h8.5" />
    </svg>
  );
}

/** What floats beside a button, each from a button of the dialog: a menu, a popover, and the tooltip of an icon button. */
function controls(): ReactNode {
  return (
    <DialogBody className="flex flex-wrap items-center gap-2">
      <Menu trigger={<Button variant="outline">Tùy chọn</Button>}>
        <MenuItem onSelect={nothing}>Đổi tên</MenuItem>
        <MenuItem onSelect={nothing}>Nhân bản</MenuItem>
      </Menu>
      <Popover
        title="Ghi chú về giọng đọc"
        trigger={<Button variant="outline">Ghi chú</Button>}
      >
        <Button>Sửa ghi chú</Button>
      </Popover>
      <IconButton label="Sao chép liên kết">{copyIcon()}</IconButton>
    </DialogBody>
  );
}

/** A dialog that holds what floats: each opens over the dialog, and Escape closes it before the dialog. */
function DialogHoldsMore(): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Mở giọng đọc
      </Button>
      <Dialog
        closeLabel="Đóng"
        onOpenChange={setOpen}
        open={open}
        title="Giọng đọc của Lan"
      >
        {controls()}
      </Dialog>
    </>
  );
}

export { DialogHoldsMore };
